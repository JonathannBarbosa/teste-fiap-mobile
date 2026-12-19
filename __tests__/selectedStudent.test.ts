import {
  estadoInicial,
  selectedStudentReducer,
} from '../src/features/student/SelectedStudentContext';
import { bianca, joana, rafael } from '../test/fixtures';

describe('selectedStudentReducer', () => {
  it('loading -> ready ao restaurar', () => {
    expect(
      selectedStudentReducer(
        { status: 'loading' },
        { type: 'RESTORED', state: { status: 'ready', aluno: rafael } },
      ),
    ).toEqual({ status: 'ready', aluno: rafael });
  });

  it('SELECTED troca o aluno', () => {
    expect(
      selectedStudentReducer(
        { status: 'ready', aluno: rafael },
        { type: 'SELECTED', aluno: joana },
      ),
    ).toEqual({ status: 'ready', aluno: joana });
  });

  it('sem alunos fica ready com aluno null', () => {
    expect(
      selectedStudentReducer(
        { status: 'loading' },
        { type: 'RESTORED', state: { status: 'ready', aluno: null } },
      ),
    ).toEqual({ status: 'ready', aluno: null });
  });
});

describe('estadoInicial (005 FR-007, FR-008)', () => {
  it('lembrado: ready com ele', () => {
    expect(estadoInicial([rafael, joana], joana)).toEqual({
      status: 'ready',
      aluno: joana,
    });
  });

  it('1 aluno: ready com ele', () => {
    expect(estadoInicial([bianca], null)).toEqual({
      status: 'ready',
      aluno: bianca,
    });
  });

  it('mais de um sem lembrado: escolhendo', () => {
    expect(estadoInicial([rafael, joana], null)).toEqual({
      status: 'escolhendo',
    });
  });

  it('nenhum: ready com null', () => {
    expect(estadoInicial([], null)).toEqual({ status: 'ready', aluno: null });
  });
});

describe('selectedStudentReducer em escolhendo', () => {
  it('SELECTED sai de escolhendo', () => {
    expect(
      selectedStudentReducer(
        { status: 'escolhendo' },
        { type: 'SELECTED', aluno: rafael },
      ),
    ).toEqual({ status: 'ready', aluno: rafael });
  });
});
