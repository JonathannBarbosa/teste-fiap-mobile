import data from '../../../../docs/responsaveis.json';

export type Responsavel = {
  id: number;
  cpf: string;
  senha: string;
  primeiroNome: string;
  sobrenome: string;
  alunos: AlunoPublico[];
};

/** Dados do aluno usados pela casca; agenda e boletim ficam para as features 003 e 004. */
export type AlunoPublico = {
  rm: number;
  primeiroNome: string;
  sobrenome: string;
  turma: string;
  periodo: string;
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
    isNonEmptyString(a.periodo)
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

function load(raw: unknown): Responsavel[] {
  if (!Array.isArray(raw) || !raw.every(isResponsavel)) {
    throw new Error('docs/responsaveis.json fora do formato esperado');
  }
  return raw;
}

const responsaveis = load(data);

export function findByCpf(cpfDigits: string): Responsavel | undefined {
  return responsaveis.find(r => r.cpf === cpfDigits);
}

export function findById(id: number): Responsavel | undefined {
  return responsaveis.find(r => r.id === id);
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
    })),
  };
}
