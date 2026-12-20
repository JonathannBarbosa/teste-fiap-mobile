// Envia os dados de docs/responsaveis.json ao Firebase com credencial de administrador
// (specs/008-firebase FR-006, FR-011, FR-012). Uso: yarn seed
//
// Credencial: o login do Firebase CLI (`npx firebase-tools login`), lido de
// ~/.config/configstore/firebase-tools.json. Fica só na máquina local, nunca no app nem no git.
// Usa as APIs REST do Firebase com fetch, sem dependências.
//
// Para cada responsável: cria ou atualiza duas contas no Auth (o e-mail dele e o e-mail interno do
// CPF) e grava o mesmo documento, sem CPF e sem senha, em responsaveis/{uid} de cada conta. No fim,
// desliga o cadastro público de contas.
//
// Senhas: as do JSON vão dentro do app (modo JSON), então as contas do Firebase usam senhas
// próprias, lidas de .senhas-firebase.json (fora do git). Quem não tem senha no arquivo ganha uma
// aleatória, gravada nele só para o dono do arquivo (specs/008-firebase R9).
import { randomBytes } from 'node:crypto';
import { chmodSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const env = Object.fromEntries(
  readFileSync(new URL('../.env', import.meta.url), 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#') && line.includes('='))
    .map(line => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
);
const projectId = env.FIREBASE_PROJECT_ID;
if (!projectId) {
  console.error('Preencha o .env (veja .env.example) antes do seed.');
  process.exit(1);
}

async function tokenDeAcesso() {
  let refresh;
  try {
    const config = JSON.parse(
      readFileSync(join(homedir(), '.config/configstore/firebase-tools.json'), 'utf8'),
    );
    refresh = config.tokens?.refresh_token;
  } catch {
    refresh = undefined;
  }
  if (!refresh) {
    console.error('Sem credencial: rode `npx firebase-tools login` antes do seed.');
    process.exit(1);
  }
  // Cliente OAuth público do próprio Firebase CLI, o mesmo que emitiu o token acima.
  const resposta = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refresh,
      client_id: '563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com',
      client_secret: 'j9iVZfS8kkCEFUPaAeJV0sAi',
    }),
  });
  if (!resposta.ok) {
    console.error('Login do Firebase CLI expirado: rode `npx firebase-tools login` de novo.');
    process.exit(1);
  }
  return (await resposta.json()).access_token;
}

const token = await tokenDeAcesso();

async function chamar(url, metodo, corpo) {
  const resposta = await fetch(url, {
    method: metodo,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': projectId,
    },
    body: JSON.stringify(corpo),
  });
  const json = await resposta.json();
  if (!resposta.ok) {
    throw new Error(`${metodo} ${url}: ${resposta.status} ${JSON.stringify(json.error ?? json)}`);
  }
  return json;
}

const AUTH = `https://identitytoolkit.googleapis.com/v1/projects/${projectId}`;
const FIRESTORE =
  `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;

async function contaComSenha(email, senha) {
  const { users } = await chamar(`${AUTH}/accounts:lookup`, 'POST', { email: [email] });
  if (users?.length) {
    const uid = users[0].localId;
    await chamar(`${AUTH}/accounts:update`, 'POST', {
      localId: uid,
      password: senha,
      disableUser: false,
    });
    return uid;
  }
  return (await chamar(`${AUTH}/accounts`, 'POST', { email, password: senha })).localId;
}

// Valor JS no formato REST do Firestore.
function valor(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  }
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(valor) } };
  return { mapValue: { fields: campos(v) } };
}
const campos = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, valor(v)]));

// E-mails de teste do seed (spec 008); a senha vem de .senhas-firebase.json (R9).
const EMAILS = {
  96929456004: 'gustavo@example.com',
  50879567007: 'adelaide@example.com',
};
const emailDoCpf = cpf => `${cpf}@cpf.fiapschool.app`;

const responsaveis = JSON.parse(
  readFileSync(new URL('../docs/responsaveis.json', import.meta.url), 'utf8'),
);

// Senha do Firebase por CPF, nunca a do JSON (R9).
const ARQUIVO_SENHAS = new URL('../.senhas-firebase.json', import.meta.url);
const senhas = existsSync(ARQUIVO_SENHAS)
  ? JSON.parse(readFileSync(ARQUIVO_SENHAS, 'utf8'))
  : {};
let senhasNovas = false;
for (const { cpf, senha } of responsaveis) {
  const atual = senhas[cpf];
  if (typeof atual !== 'string' || atual.length < 12 || atual === senha) {
    senhas[cpf] = randomBytes(12).toString('base64url');
    senhasNovas = true;
  }
}
if (senhasNovas) {
  writeFileSync(ARQUIVO_SENHAS, `${JSON.stringify(senhas, null, 2)}\n`, { mode: 0o600 });
  console.log('Senhas novas do Firebase gravadas em .senhas-firebase.json (fora do git).');
}
chmodSync(ARQUIVO_SENHAS, 0o600);

for (const { cpf, senha: _senhaDoJson, ...dados } of responsaveis) {
  for (const email of [EMAILS[cpf], emailDoCpf(cpf)].filter(Boolean)) {
    const uid = await contaComSenha(email, senhas[cpf]);
    await chamar(`${FIRESTORE}/responsaveis/${uid}`, 'PATCH', { fields: campos(dados) });
    console.log(`${email}: ok`);
  }
}

// Cadastro público desligado: só o seed cria contas (FR-012).
await chamar(
  `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/config` +
    '?updateMask=client.permissions.disabledUserSignup',
  'PATCH',
  { client: { permissions: { disabledUserSignup: true } } },
);
console.log('Cadastro público de contas: desligado');
