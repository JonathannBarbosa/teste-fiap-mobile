import data from '../docs/responsaveis.json';
import {
  anosDoAluno,
  boletimEfetivo,
  formatFaltas,
  formatNota,
  rotuloAno,
  rotuloDisciplina,
  rotuloTrimestre,
  ordenarDisciplinas,
  type OrdemDisciplinas,
} from '../src/features/boletim/format';
import { joana, rafael } from '../test/fixtures';

describe('formatNota e formatFaltas (FR-006, FR-007)', () => {
  it.each([
    [9.5, '9,5'],
    [8, '8,0'],
    [10, '10,0'],
    [null, '-'],
  ])('nota %p vira "%s"', (nota, esperado) => {
    expect(formatNota(nota)).toBe(esperado);
  });

  it('faltas inteiras como texto; null vira "-"', () => {
    expect(formatFaltas(0)).toBe('0');
    expect(formatFaltas(4)).toBe('4');
    expect(formatFaltas(null)).toBe('-');
  });

  it('todas as disciplinas do JSON formatam como os dados (SC-001)', () => {
    for (const r of data) {
      for (const a of r.alunos) {
        for (const b of a.boletim) {
          for (const t of b.trimestres) {
            for (const d of t.disciplinas) {
              expect(formatNota(d.nota)).toBe(
                d.nota === null ? '-' : d.nota.toFixed(1).replace('.', ','),
              );
              expect(formatFaltas(d.faltas)).toBe(
                d.faltas === null ? '-' : String(d.faltas),
              );
            }
          }
        }
      }
    }
  });
});

describe('rótulos', () => {
  it('trimestre com indicador ordinal, como no Figma', () => {
    expect(rotuloTrimestre(1)).toBe('1\u00BA TRIMESTRE');
  });

  it('ano no formato "<turma> - <ano>"', () => {
    expect(rotuloAno({ turma: '7EF', ano: '2025', trimestres: [] })).toBe(
      '7EF - 2025',
    );
  });
});

describe('anosDoAluno (FR-008)', () => {
  it('do mais recente ao mais antigo', () => {
    expect(
      anosDoAluno({ ...rafael, boletim: [...rafael.boletim].reverse() }).map(
        b => b.ano,
      ),
    ).toEqual(['2025', '2024']);
  });
});

describe('boletimEfetivo (FR-009, FR-013)', () => {
  it('mesmo rm e ano existente → estado guardado', () => {
    expect(
      boletimEfetivo({ rm: rafael.rm, ano: '2024', abertos: ['t1'] }, rafael),
    ).toEqual({ ano: '2024', abertos: ['t1'] });
  });

  it('outro rm → ano mais recente, nada aberto', () => {
    expect(
      boletimEfetivo({ rm: rafael.rm, ano: '2024', abertos: ['t1'] }, joana),
    ).toEqual({ ano: '2025', abertos: [] });
  });

  it('ano inexistente ou sem estado → inicial', () => {
    expect(
      boletimEfetivo({ rm: rafael.rm, ano: '2010', abertos: ['t1'] }, rafael),
    ).toEqual({ ano: '2025', abertos: [] });
    expect(boletimEfetivo(null, rafael)).toEqual({ ano: '2025', abertos: [] });
  });

  it('sem aluno ou sem boletim → null', () => {
    expect(boletimEfetivo(null, null)).toBeNull();
    expect(boletimEfetivo(null, { ...rafael, boletim: [] })).toBeNull();
  });
});

describe('rotuloDisciplina (009 FR-011)', () => {
  it.each([
    ['Matemática I', 7.5, 2, 'Matemática I, nota 7,5, 2 faltas'],
    ['Arte', 8, 1, 'Arte, nota 8,0, 1 falta'],
    ['Inglês', 10, 0, 'Inglês, nota 10,0, 0 faltas'],
    ['Física', null, null, 'Física, sem nota, faltas não informadas'],
  ])('%s', (nome, nota, faltas, esperado) => {
    expect(rotuloDisciplina(nome, nota, faltas)).toBe(esperado);
  });
});

describe('ordenarDisciplinas (009 FR-020)', () => {
  const lista = [
    { nome: 'Matemática', nota: 7, faltas: 2 },
    { nome: 'artes', nota: null, faltas: null },
    { nome: 'Biologia', nota: 9.5, faltas: 0 },
    { nome: 'Química', nota: 7, faltas: 5 },
  ];
  const nomes = (ordem: OrdemDisciplinas) =>
    ordenarDisciplinas(lista, ordem).map(x => x.disciplina.nome);

  it('ordem do boletim mantém os dados', () => {
    expect(nomes('original')).toEqual([
      'Matemática',
      'artes',
      'Biologia',
      'Química',
    ]);
  });

  it('maior nota primeiro; empate na ordem dos dados; sem nota no fim', () => {
    expect(nomes('maiorNota')).toEqual([
      'Biologia',
      'Matemática',
      'Química',
      'artes',
    ]);
  });

  it('menor nota primeiro; sem nota no fim', () => {
    expect(nomes('menorNota')).toEqual([
      'Matemática',
      'Química',
      'Biologia',
      'artes',
    ]);
  });

  it('mais faltas primeiro; sem faltas informadas no fim', () => {
    expect(nomes('maisFaltas')).toEqual([
      'Química',
      'Matemática',
      'Biologia',
      'artes',
    ]);
  });

  it('nome de A a Z, sem diferenciar maiúsculas', () => {
    expect(nomes('nome')).toEqual([
      'artes',
      'Biologia',
      'Matemática',
      'Química',
    ]);
  });

  it('guarda o índice original de cada disciplina', () => {
    expect(ordenarDisciplinas(lista, 'maiorNota')[0].indice).toBe(2);
  });
});
