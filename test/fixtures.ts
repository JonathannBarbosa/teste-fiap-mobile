import type {
  AlunoPublico,
  ResponsavelPublico,
} from '../src/features/auth/data/responsaveis';

// Espelho de docs/responsaveis.json sem CPF, senha, agenda e boletim.
export const rafael: AlunoPublico = {
  rm: 12567,
  primeiroNome: 'Rafael',
  sobrenome: 'da Silva',
  turma: '7EF',
  periodo: 'Matutino',
};

export const joana: AlunoPublico = {
  rm: 12568,
  primeiroNome: 'Joana',
  sobrenome: 'da Silva',
  turma: '2EM',
  periodo: 'Matutino',
};

export const bianca: AlunoPublico = {
  rm: 13752,
  primeiroNome: 'Bianca',
  sobrenome: 'Silveira da Costa',
  turma: '1EF',
  periodo: 'Tarde',
};

export const gustavo: ResponsavelPublico = {
  id: 1,
  primeiroNome: 'Gustavo',
  sobrenome: 'da Silva',
  alunos: [rafael, joana],
};

export const adelaide: ResponsavelPublico = {
  id: 2,
  primeiroNome: 'Adelaide',
  sobrenome: 'Silveira da Costa',
  alunos: [bianca],
};
