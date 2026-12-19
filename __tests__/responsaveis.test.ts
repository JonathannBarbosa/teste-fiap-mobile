import { findById, toPublico } from '../src/features/auth/data/responsaveis';
import { adelaide, bianca, gustavo, rafael } from '../test/fixtures';

describe('toPublico com alunos (data-model 002 e 003)', () => {
  it('Gustavo tem Rafael e Joana; Adelaide tem Bianca', () => {
    expect(toPublico(findById(1)!)).toEqual(gustavo);
    expect(toPublico(findById(2)!)).toEqual(adelaide);
  });

  it('não expõe CPF, senha nem boletim', () => {
    const publico = toPublico(findById(1)!);
    const json = JSON.stringify(publico);
    for (const campo of ['cpf', 'senha', 'boletim']) {
      expect(json).not.toContain(`"${campo}"`);
    }
  });
});

describe('agenda do aluno (003-agenda data-model)', () => {
  it('cada aluno tem 7 dias, de 16 a 22 de março de 2025, em ordem', () => {
    for (const aluno of [...gustavo.alunos, ...adelaide.alunos]) {
      expect(aluno.agenda.map(d => d.dia)).toEqual([
        '2025-03-16',
        '2025-03-17',
        '2025-03-18',
        '2025-03-19',
        '2025-03-20',
        '2025-03-21',
        '2025-03-22',
      ]);
    }
  });

  it('domingo 16 e sábado 22 não têm aulas', () => {
    const publico = toPublico(findById(1)!);
    for (const aluno of publico.alunos) {
      expect(aluno.agenda[0].aulas).toEqual([]);
      expect(aluno.agenda[6].aulas).toEqual([]);
    }
  });

  it('Rafael em 17/03 começa por Matemática I às 07:15; Bianca por Língua Portuguesa às 13:15', () => {
    expect(rafael.agenda[1].aulas[0]).toEqual({
      horario: '07:15 - 08:00',
      disciplina: 'Matemática I',
    });
    expect(bianca.agenda[1].aulas[0]).toEqual({
      horario: '13:15 - 14:00',
      disciplina: 'Língua Portuguesa',
    });
  });
});
