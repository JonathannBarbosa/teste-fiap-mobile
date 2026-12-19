import data from '../docs/responsaveis.json';
import type {
  AlunoPublico,
  BoletimAnual,
  DiaAgenda,
  ResponsavelPublico,
} from '../src/features/auth/data/responsaveis';

// Espelho de docs/responsaveis.json sem CPF e senha. Agenda e boletim vêm do próprio JSON.
function alunoDoJson(rm: number) {
  for (const r of data) {
    for (const a of r.alunos) {
      if (a.rm === rm) {
        return a;
      }
    }
  }
  throw new Error(`aluno ${rm} fora do JSON`);
}

function agendaDe(rm: number): DiaAgenda[] {
  return alunoDoJson(rm).agenda;
}

function boletimDe(rm: number): BoletimAnual[] {
  return alunoDoJson(rm).boletim as BoletimAnual[];
}
export const rafael: AlunoPublico = {
  rm: 12567,
  primeiroNome: 'Rafael',
  sobrenome: 'da Silva',
  turma: '7EF',
  periodo: 'Matutino',
  agenda: agendaDe(12567),
  boletim: boletimDe(12567),
};

export const joana: AlunoPublico = {
  rm: 12568,
  primeiroNome: 'Joana',
  sobrenome: 'da Silva',
  turma: '2EM',
  periodo: 'Matutino',
  agenda: agendaDe(12568),
  boletim: boletimDe(12568),
};

export const bianca: AlunoPublico = {
  rm: 13752,
  primeiroNome: 'Bianca',
  sobrenome: 'Silveira da Costa',
  turma: '1EF',
  periodo: 'Tarde',
  agenda: agendaDe(13752),
  boletim: boletimDe(13752),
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
