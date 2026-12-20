import {
  carregar,
  carregarRemoto,
} from '../src/features/auth/data/responsaveis';
import data from '../docs/responsaveis.json';
import {
  LOGIN_TYPE_KEY,
  readLoginType,
  saveLoginType,
} from '../src/features/auth/session/loginTypeStorage';
import { appStorage } from '../src/storage/appStorage';

// Cópia do JSON real para alterar um campo por vez (007 FR-003: dado fora do formato vira null).
function copia(): any[] {
  return JSON.parse(JSON.stringify(data));
}

function aluno0(d: any[]) {
  return d[0].alunos[0];
}

describe('carregar recusa dados fora do formato (007 FR-003)', () => {
  const casos: [string, (d: any[]) => void][] = [
    ['aula nula', d => (aluno0(d).agenda[1].aulas[0] = null)],
    [
      'aula sem disciplina',
      d => (aluno0(d).agenda[1].aulas[0].disciplina = ''),
    ],
    ['dia nulo', d => (aluno0(d).agenda[0] = null)],
    ['dia fora do formato', d => (aluno0(d).agenda[0].dia = '16/03/2025')],
    ['dia inexistente', d => (aluno0(d).agenda[0].dia = '2025-02-30')],
    ['aulas que não são lista', d => (aluno0(d).agenda[0].aulas = 'nenhuma')],
    [
      'disciplina nula',
      d => (aluno0(d).boletim[0].trimestres[0].disciplinas[0] = null),
    ],
    [
      'nota acima de 10',
      d => (aluno0(d).boletim[0].trimestres[0].disciplinas[0].nota = 11),
    ],
    [
      'nota negativa',
      d => (aluno0(d).boletim[0].trimestres[0].disciplinas[0].nota = -1),
    ],
    [
      'faltas fracionadas',
      d => (aluno0(d).boletim[0].trimestres[0].disciplinas[0].faltas = 1.5),
    ],
    [
      'faltas negativas',
      d => (aluno0(d).boletim[0].trimestres[0].disciplinas[0].faltas = -2),
    ],
    ['trimestre nulo', d => (aluno0(d).boletim[0].trimestres[0] = null)],
    ['trimestre 4', d => (aluno0(d).boletim[0].trimestres[0].trimestre = 4)],
    ['boletim anual nulo', d => (aluno0(d).boletim[0] = null)],
    ['ano com dois dígitos', d => (aluno0(d).boletim[0].ano = '25')],
    ['ano numérico', d => (aluno0(d).boletim[0].ano = 2025)],
    ['aluno nulo', d => (d[0].alunos[0] = null)],
    ['RM em texto', d => (aluno0(d).rm = '123')],
    ['agenda que não é lista', d => (aluno0(d).agenda = {})],
    ['boletim que não é lista', d => (aluno0(d).boletim = {})],
    ['responsável nulo', d => (d[0] = null)],
    ['CPF com máscara', d => (d[0].cpf = '969.294.560-04')],
    ['senha vazia', d => (d[0].senha = '')],
  ];

  it.each(casos)('%s', (_nome, alterar) => {
    const d = copia();
    alterar(d);
    expect(carregar(d)).toBeNull();
  });

  it('aceita nota e faltas nulas (disciplina sem lançamento)', () => {
    const d = copia();
    const disc = aluno0(d).boletim[0].trimestres[0].disciplinas[0];
    disc.nota = null;
    disc.faltas = null;
    expect(carregar(d)).not.toBeNull();
  });
});

describe('carregarRemoto (008 R4)', () => {
  it('recusa documento que não é objeto', () => {
    expect(carregarRemoto(null)).toBeNull();
    expect(carregarRemoto('texto')).toBeNull();
  });

  it('recusa documento com aluno fora do formato', () => {
    const { cpf, senha, ...doc } = copia()[0];
    expect(cpf && senha).toBeTruthy();
    doc.alunos[0].rm = 'x';
    expect(carregarRemoto(doc)).toBeNull();
  });
});

describe('tipo de login guardado (009 FR-018)', () => {
  afterEach(() => jest.restoreAllMocks());

  it('valor desconhecido no armazenamento vale como nenhum', async () => {
    await appStorage.setItem(LOGIN_TYPE_KEY, 'telefone');
    expect(await readLoginType()).toBeNull();
  });

  it('falha ao ler devolve null', async () => {
    jest.spyOn(appStorage, 'getItem').mockRejectedValueOnce(new Error('falha'));
    expect(await readLoginType()).toBeNull();
  });

  it('falha ao gravar não lança erro', async () => {
    jest.spyOn(appStorage, 'setItem').mockRejectedValueOnce(new Error('falha'));
    await expect(saveLoginType('email')).resolves.toBeUndefined();
  });
});
