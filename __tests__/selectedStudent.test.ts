import {
  selecaoInicial,
  selectedStudentReducer,
} from '../src/features/student/SelectedStudentContext';
import { bianca, joana, rafael } from '../test/fixtures';

describe('selectedStudentReducer', () => {
  it('loading -> ready ao restaurar', () => {
    expect(
      selectedStudentReducer(
        { status: 'loading' },
        { type: 'RESTORED', aluno: rafael },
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
        { type: 'RESTORED', aluno: null },
      ),
    ).toEqual({ status: 'ready', aluno: null });
  });
});

describe('selecaoInicial', () => {
  it('1 aluno: ele (FR-008)', () => {
    expect(selecaoInicial([bianca])).toEqual(bianca);
  });

  it('mais de um: o primeiro, provisório até a 005 (FR-009)', () => {
    expect(selecaoInicial([rafael, joana])).toEqual(rafael);
  });

  it('nenhum: null', () => {
    expect(selecaoInicial([])).toBeNull();
  });
});
