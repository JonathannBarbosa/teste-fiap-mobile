import data from '../docs/responsaveis.json';
import {
  aulasDoDia,
  proximoDiaComAulas,
  horarioFalado,
  resumoDoDia,
  diaEfetivo,
  diaInicial,
  formatDia,
} from '../src/features/agenda/dates';
import { joana, rafael } from '../test/fixtures';

describe('formatDia (FR-004, SC-003)', () => {
  it.each([
    ['2025-03-16', '16 de março, domingo'],
    ['2025-03-17', '17 de março, segunda-feira'],
    ['2025-03-18', '18 de março, terça-feira'],
    ['2025-03-19', '19 de março, quarta-feira'],
    ['2025-03-20', '20 de março, quinta-feira'],
    ['2025-03-21', '21 de março, sexta-feira'],
    ['2025-03-22', '22 de março, sábado'],
  ])('%s vira "%s"', (dia, esperado) => {
    expect(formatDia(dia)).toBe(esperado);
  });

  it('formata todos os dias de todos os alunos do JSON', () => {
    for (const r of data) {
      for (const a of r.alunos) {
        for (const d of a.agenda) {
          expect(formatDia(d.dia)).toMatch(/^\d{1,2} de [a-zç]+, [a-zçá-]+$/);
        }
      }
    }
  });

  it('meses e dias sem zero à esquerda', () => {
    expect(formatDia('2025-01-05')).toBe('5 de janeiro, domingo');
    expect(formatDia('2024-12-31')).toBe('31 de dezembro, terça-feira');
  });
});

describe('diaInicial', () => {
  it('é o primeiro dia da agenda', () => {
    expect(diaInicial(rafael.agenda)).toBe('2025-03-16');
  });

  it('agenda vazia → null', () => {
    expect(diaInicial([])).toBeNull();
  });
});

describe('aulasDoDia (FR-002, SC-001)', () => {
  it('aulas de Rafael em 17/03, na ordem dos dados', () => {
    const aulas = aulasDoDia(rafael.agenda, '2025-03-17');
    expect(aulas).toHaveLength(6);
    expect(aulas[0].disciplina).toBe('Matemática I');
  });

  it('dia sem aulas e dia inexistente → []', () => {
    expect(aulasDoDia(rafael.agenda, '2025-03-16')).toEqual([]);
    expect(aulasDoDia(rafael.agenda, '2025-04-01')).toEqual([]);
  });
});

describe('diaEfetivo (FR-008, FR-012)', () => {
  it('mesmo rm e dia existente → o dia escolhido', () => {
    expect(diaEfetivo({ rm: rafael.rm, dia: '2025-03-18' }, rafael)).toBe(
      '2025-03-18',
    );
  });

  it('outro rm → dia inicial do aluno', () => {
    expect(diaEfetivo({ rm: rafael.rm, dia: '2025-03-18' }, joana)).toBe(
      '2025-03-16',
    );
  });

  it('dia que não existe na agenda → dia inicial', () => {
    expect(diaEfetivo({ rm: rafael.rm, dia: '2025-04-01' }, rafael)).toBe(
      '2025-03-16',
    );
  });

  it('sem escolha → dia inicial', () => {
    expect(diaEfetivo(null, rafael)).toBe('2025-03-16');
  });

  it('sem aluno ou agenda vazia → null', () => {
    expect(diaEfetivo(null, null)).toBeNull();
    expect(diaEfetivo(null, { ...rafael, agenda: [] })).toBeNull();
  });
});

describe('resumo do dia para o leitor de tela (009 FR-016)', () => {
  const aula = (horario: string) => ({ horario, disciplina: 'X' });

  it('conta as aulas e diz o início e o fim', () => {
    expect(resumoDoDia([aula('07:15 - 08:00'), aula('11:30 - 12:15')])).toBe(
      '2 aulas, das 07:15 às 12:15',
    );
  });

  it('uma aula no singular', () => {
    expect(resumoDoDia([aula('07:15 - 08:00')])).toBe(
      '1 aula, das 07:15 às 08:00',
    );
  });

  it('horário fora do formato: só a quantidade', () => {
    expect(resumoDoDia([aula('manhã')])).toBe('1 aula');
  });

  it('troca o hífen do horário por "às"', () => {
    expect(horarioFalado('07:15 - 08:00')).toBe('07:15 às 08:00');
  });
});

describe('proximoDiaComAulas (009 FR-021)', () => {
  const agenda = [
    { dia: '2025-03-16', aulas: [] },
    {
      dia: '2025-03-17',
      aulas: [{ horario: '07:15 - 08:00', disciplina: 'X' }],
    },
    { dia: '2025-03-22', aulas: [] },
  ];
  it('acha o próximo dia com aulas depois do atual', () => {
    expect(proximoDiaComAulas(agenda, '2025-03-16')).toBe('2025-03-17');
  });
  it('sem próximo com aulas, null', () => {
    expect(proximoDiaComAulas(agenda, '2025-03-17')).toBeNull();
    expect(proximoDiaComAulas(agenda, '2025-03-22')).toBeNull();
  });
});
