import type { AlunoPublico, BoletimAnual } from '../auth/data/responsaveis';

/**
 * Estado do boletim guardado na casca: vale só para o aluno do `rm`. `abertos` tem as chaves
 * `t<n>` (trimestre) e `t<n>:<i>` (disciplina de índice `i`) (specs/004-boletim/research.md R4).
 */
export type EstadoBoletim = {
  rm: number;
  ano: string;
  abertos: string[];
} | null;

export type BoletimEfetivo = { ano: string; abertos: string[] };

/** `9.5` → "9,5", `8` → "8,0", `null` → "-" (FR-006, FR-007). */
export function formatNota(nota: number | null): string {
  return nota === null ? '-' : nota.toFixed(1).replace('.', ',');
}

export function formatFaltas(faltas: number | null): string {
  return faltas === null ? '-' : String(faltas);
}

/**
 * Leitura completa para o leitor de tela: "Matemática I, nota 7,5, 2 faltas"; sem valor, "sem
 * nota" e "faltas não informadas" (specs/009-melhorias FR-011).
 */
export function rotuloDisciplina(
  nome: string,
  nota: number | null,
  faltas: number | null,
): string {
  const n = nota === null ? 'sem nota' : `nota ${formatNota(nota)}`;
  const f =
    faltas === null
      ? 'faltas não informadas'
      : `${faltas} ${faltas === 1 ? 'falta' : 'faltas'}`;
  return `${nome}, ${n}, ${f}`;
}

/** "1º TRIMESTRE": indicador ordinal (U+00BA), como no texto do nó do Figma. */
export function rotuloTrimestre(numero: number): string {
  return `${numero}\u00BA TRIMESTRE`;
}

export function rotuloAno(boletim: BoletimAnual): string {
  return `${boletim.turma} - ${boletim.ano}`;
}

/** Anos do mais recente ao mais antigo (FR-008). */
export function anosDoAluno(aluno: AlunoPublico): BoletimAnual[] {
  return [...aluno.boletim].sort((a, b) => Number(b.ano) - Number(a.ano));
}

export function boletimEfetivo(
  estado: EstadoBoletim,
  aluno: AlunoPublico | null,
): BoletimEfetivo | null {
  if (!aluno) {
    return null;
  }
  const anos = anosDoAluno(aluno);
  if (anos.length === 0) {
    return null;
  }
  if (
    estado &&
    estado.rm === aluno.rm &&
    anos.some(b => b.ano === estado.ano)
  ) {
    return { ano: estado.ano, abertos: estado.abertos };
  }
  return { ano: anos[0].ano, abertos: [] };
}

/** Ordem das disciplinas de um trimestre (009 FR-020). "original" é a ordem dos dados. */
export type OrdemDisciplinas =
  | 'original'
  | 'maiorNota'
  | 'menorNota'
  | 'maisFaltas'
  | 'nome';

export const ORDENS: {
  id: OrdemDisciplinas;
  titulo: string;
  rotulo: string;
}[] = [
  { id: 'original', titulo: 'Ordem do boletim', rotulo: 'ORDENAR' },
  { id: 'maiorNota', titulo: 'Maior nota', rotulo: 'MAIOR NOTA' },
  { id: 'menorNota', titulo: 'Menor nota', rotulo: 'MENOR NOTA' },
  { id: 'maisFaltas', titulo: 'Mais faltas', rotulo: 'MAIS FALTAS' },
  { id: 'nome', titulo: 'Nome (A a Z)', rotulo: 'A A Z' },
];

/**
 * Disciplinas na ordem pedida, com o índice original (as chaves de "aberta" usam esse índice).
 * Sem nota ou sem faltas vai para o fim; empate mantém a ordem dos dados.
 */
export function ordenarDisciplinas<
  T extends { nome: string; nota: number | null; faltas: number | null },
>(
  disciplinas: T[],
  ordem: OrdemDisciplinas,
): { disciplina: T; indice: number }[] {
  const itens = disciplinas.map((disciplina, indice) => ({
    disciplina,
    indice,
  }));
  const nulosNoFim = (
    a: number | null,
    b: number | null,
    desc: boolean,
  ): number => {
    if (a === null || b === null) {
      return a === b ? 0 : a === null ? 1 : -1;
    }
    return desc ? b - a : a - b;
  };
  const comparar: Record<
    OrdemDisciplinas,
    (a: (typeof itens)[number], b: (typeof itens)[number]) => number
  > = {
    original: () => 0,
    maiorNota: (a, b) => nulosNoFim(a.disciplina.nota, b.disciplina.nota, true),
    menorNota: (a, b) =>
      nulosNoFim(a.disciplina.nota, b.disciplina.nota, false),
    maisFaltas: (a, b) =>
      nulosNoFim(a.disciplina.faltas, b.disciplina.faltas, true),
    nome: (a, b) =>
      a.disciplina.nome.localeCompare(b.disciplina.nome, 'pt-BR', {
        sensitivity: 'base',
      }),
  };
  return itens.sort((a, b) => comparar[ordem](a, b) || a.indice - b.indice);
}
