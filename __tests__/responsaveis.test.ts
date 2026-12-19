import {
  carregar,
  dadosDisponiveis,
  findById,
  toPublico,
} from '../src/features/auth/data/responsaveis';
import data from '../docs/responsaveis.json';
import { adelaide, bianca, gustavo, joana, rafael } from '../test/fixtures';

describe('toPublico com alunos (data-model 002 e 003)', () => {
  it('Gustavo tem Rafael e Joana; Adelaide tem Bianca', () => {
    expect(toPublico(findById(1)!)).toEqual(gustavo);
    expect(toPublico(findById(2)!)).toEqual(adelaide);
  });

  it('não expõe CPF nem senha', () => {
    const publico = toPublico(findById(1)!);
    const json = JSON.stringify(publico);
    for (const campo of ['cpf', 'senha']) {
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

describe('boletim do aluno (004-boletim data-model)', () => {
  it('Rafael tem 2025 (7EF) e 2024 (6EF); Joana e Bianca só 2025', () => {
    expect(rafael.boletim.map(b => `${b.turma} - ${b.ano}`)).toEqual([
      '7EF - 2025',
      '6EF - 2024',
    ]);
    expect(joana.boletim.map(b => b.ano)).toEqual(['2025']);
    expect(bianca.boletim.map(b => b.ano)).toEqual(['2025']);
  });

  it('Rafael 2025: 1º trimestre começa por Língua Portuguesa 9.5 / 0; 2º e 3º sem notas', () => {
    const [t1, t2, t3] = rafael.boletim[0].trimestres;
    expect(t1.disciplinas[0]).toEqual({
      nome: 'Língua Portuguesa',
      nota: 9.5,
      faltas: 0,
    });
    for (const t of [t2, t3]) {
      expect(
        t.disciplinas.every(d => d.nota === null && d.faltas === null),
      ).toBe(true);
    }
  });

  it('Bianca tem 11 disciplinas no 1º trimestre e 12 nos demais', () => {
    expect(bianca.boletim[0].trimestres.map(t => t.disciplinas.length)).toEqual(
      [11, 12, 12],
    );
  });
});

describe('carga dos dados (007 FR-005, FR-006)', () => {
  it('o JSON do teste carrega', () => {
    expect(dadosDisponiveis()).toBe(true);
  });

  it('JSON fora do formato devolve null', () => {
    expect(carregar({ nao: 'lista' })).toBeNull();
    expect(carregar([{ id: 1 }])).toBeNull();
  });

  it('aluno sem agenda ou boletim vira lista vazia', () => {
    const copia = JSON.parse(JSON.stringify(data));
    delete copia[1].alunos[0].agenda;
    delete copia[1].alunos[0].boletim;
    const lista = carregar(copia);
    expect(lista).not.toBeNull();
    const publico = toPublico(lista![1]);
    expect(publico.alunos[0].agenda).toEqual([]);
    expect(publico.alunos[0].boletim).toEqual([]);
  });
});
