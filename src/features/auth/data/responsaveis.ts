import data from '../../../../docs/responsaveis.json';

export type Responsavel = {
  id: number;
  cpf: string;
  senha: string;
  primeiroNome: string;
  sobrenome: string;
  alunos: AlunoPublico[];
};

export type Aula = {
  horario: string;
  disciplina: string;
};

/** Um dia da agenda: data ISO `AAAA-MM-DD` e aulas na ordem dos dados (003-agenda data-model). */
export type DiaAgenda = {
  dia: string;
  aulas: Aula[];
};

export type ResultadoDisciplina = {
  nome: string;
  nota: number | null;
  faltas: number | null;
};

export type Trimestre = {
  trimestre: number;
  disciplinas: ResultadoDisciplina[];
};

/** Boletim de um ano (004-boletim data-model). */
export type BoletimAnual = {
  ano: string;
  turma: string;
  trimestres: Trimestre[];
};

/** Dados do aluno usados pela casca, pela agenda e pelo boletim. */
export type AlunoPublico = {
  rm: number;
  primeiroNome: string;
  sobrenome: string;
  turma: string;
  periodo: string;
  agenda: DiaAgenda[];
  boletim: BoletimAnual[];
};

/** Dados expostos à UI: nunca contém senha nem CPF (FR-010). */
export type ResponsavelPublico = {
  id: number;
  primeiroNome: string;
  sobrenome: string;
  alunos: AlunoPublico[];
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isAula(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const a = value as Record<string, unknown>;
  return isNonEmptyString(a.horario) && isNonEmptyString(a.disciplina);
}

function isIsoDate(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function isDiaAgenda(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const d = value as Record<string, unknown>;
  return isIsoDate(d.dia) && Array.isArray(d.aulas) && d.aulas.every(isAula);
}

function isDisciplina(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const d = value as Record<string, unknown>;
  const notaOk =
    d.nota === null ||
    (typeof d.nota === 'number' && d.nota >= 0 && d.nota <= 10);
  const faltasOk =
    d.faltas === null ||
    (Number.isInteger(d.faltas) && (d.faltas as number) >= 0);
  return isNonEmptyString(d.nome) && notaOk && faltasOk;
}

function isTrimestre(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const t = value as Record<string, unknown>;
  return (
    (t.trimestre === 1 || t.trimestre === 2 || t.trimestre === 3) &&
    Array.isArray(t.disciplinas) &&
    t.disciplinas.every(isDisciplina)
  );
}

function isBoletimAnual(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const b = value as Record<string, unknown>;
  return (
    typeof b.ano === 'string' &&
    /^\d{4}$/.test(b.ano) &&
    isNonEmptyString(b.turma) &&
    Array.isArray(b.trimestres) &&
    b.trimestres.every(isTrimestre)
  );
}

function isAluno(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const a = value as Record<string, unknown>;
  return (
    Number.isInteger(a.rm) &&
    isNonEmptyString(a.primeiroNome) &&
    isNonEmptyString(a.sobrenome) &&
    isNonEmptyString(a.turma) &&
    isNonEmptyString(a.periodo) &&
    // agenda e boletim ausentes valem como listas vazias (007 FR-005).
    (a.agenda === undefined ||
      (Array.isArray(a.agenda) && a.agenda.every(isDiaAgenda))) &&
    (a.boletim === undefined ||
      (Array.isArray(a.boletim) && a.boletim.every(isBoletimAnual)))
  );
}

function isResponsavel(value: unknown): value is Responsavel {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const r = value as Record<string, unknown>;
  return (
    Number.isInteger(r.id) &&
    typeof r.cpf === 'string' &&
    /^\d{11}$/.test(r.cpf) &&
    isNonEmptyString(r.senha) &&
    isNonEmptyString(r.primeiroNome) &&
    isNonEmptyString(r.sobrenome) &&
    Array.isArray(r.alunos) &&
    r.alunos.every(isAluno)
  );
}

/**
 * Valida os dados; fora do formato devolve null em vez de lançar erro, e o app mostra a tela de
 * dados indisponíveis (specs/007-cenarios-de-erro/plan.md D1).
 */
export function carregar(raw: unknown): Responsavel[] | null {
  if (!Array.isArray(raw) || !raw.every(isResponsavel)) {
    return null;
  }
  return raw;
}

/**
 * Valida um documento do Firestore: mesmo formato do JSON sem `cpf` e `senha`
 * (specs/008-firebase research R4). Fora do formato devolve null.
 */
export function carregarRemoto(raw: unknown): ResponsavelPublico | null {
  if (typeof raw !== 'object' || raw === null) {
    return null;
  }
  const doc = {
    ...(raw as Record<string, unknown>),
    cpf: '00000000000',
    senha: '-',
  };
  return isResponsavel(doc) ? toPublico(doc) : null;
}

const responsaveis = carregar(data);

export function dadosDisponiveis(): boolean {
  return responsaveis !== null;
}

export function findByCpf(cpfDigits: string): Responsavel | undefined {
  return responsaveis?.find(r => r.cpf === cpfDigits);
}

export function findById(id: number): Responsavel | undefined {
  return responsaveis?.find(r => r.id === id);
}

export function toPublico(r: Responsavel): ResponsavelPublico {
  return {
    id: r.id,
    primeiroNome: r.primeiroNome,
    sobrenome: r.sobrenome,
    alunos: r.alunos.map(a => ({
      rm: a.rm,
      primeiroNome: a.primeiroNome,
      sobrenome: a.sobrenome,
      turma: a.turma,
      periodo: a.periodo,
      agenda: (a.agenda ?? []).map(d => ({
        dia: d.dia,
        aulas: d.aulas.map(aula => ({
          horario: aula.horario,
          disciplina: aula.disciplina,
        })),
      })),
      boletim: (a.boletim ?? []).map(b => ({
        ano: b.ano,
        turma: b.turma,
        trimestres: b.trimestres.map(t => ({
          trimestre: t.trimestre,
          disciplinas: t.disciplinas.map(d => ({
            nome: d.nome,
            nota: d.nota,
            faltas: d.faltas,
          })),
        })),
      })),
    })),
  };
}
