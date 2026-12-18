import data from '../../../../docs/responsaveis.json';

export type Responsavel = {
  id: number;
  cpf: string;
  senha: string;
  primeiroNome: string;
  sobrenome: string;
  alunos: unknown[];
};

/** Dados expostos à UI: nunca contém senha nem CPF (FR-010). */
export type ResponsavelPublico = {
  id: number;
  primeiroNome: string;
  sobrenome: string;
  quantidadeAlunos: number;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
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
    Array.isArray(r.alunos)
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
    quantidadeAlunos: r.alunos.length,
  };
}
