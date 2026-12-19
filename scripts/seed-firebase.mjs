// Envia os dados de docs/responsaveis.json ao Firebase (specs/008-firebase research R6).
// Para cada responsável: cria a conta de e-mail/senha (ou entra, se já existe) e grava o
// próprio documento em responsaveis/{uid}, sem CPF e sem senha. Uso: yarn seed
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getFirestore, setDoc, terminate } from 'firebase/firestore';

const env = Object.fromEntries(
  readFileSync(new URL('../.env', import.meta.url), 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#') && line.includes('='))
    .map(line => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
);

if (!env.FIREBASE_PROJECT_ID) {
  console.error('Preencha o .env (veja .env.example) antes do seed.');
  process.exit(1);
}

// E-mails de teste do seed (spec 008); a senha é a do JSON do teste.
const EMAILS = {
  96929456004: 'gustavo@example.com',
  50879567007: 'adelaide@example.com',
};

const app = initializeApp({
  apiKey: env.FIREBASE_API_KEY,
  authDomain: env.FIREBASE_AUTH_DOMAIN,
  projectId: env.FIREBASE_PROJECT_ID,
  storageBucket: env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.FIREBASE_MESSAGING_SENDER_ID,
  appId: env.FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);

const responsaveis = JSON.parse(
  readFileSync(new URL('../docs/responsaveis.json', import.meta.url), 'utf8'),
);

for (const { cpf, senha, ...dados } of responsaveis) {
  const email = EMAILS[cpf];
  if (!email) {
    console.warn(`Sem e-mail de seed para o responsável ${dados.id}; ignorado.`);
    continue;
  }
  let credencial;
  try {
    credencial = await createUserWithEmailAndPassword(auth, email, senha);
  } catch (error) {
    if (error.code !== 'auth/email-already-in-use') {
      throw error;
    }
    credencial = await signInWithEmailAndPassword(auth, email, senha);
  }
  await setDoc(doc(db, 'responsaveis', credencial.user.uid), dados);
  console.log(`${email}: ok`);
  await signOut(auth);
}

await terminate(db);
process.exit(0);
