import { linhaAluno, nomeCompleto } from '../src/features/student/format';
import { joana, rafael } from '../test/fixtures';

describe('format do aluno (005 FR-002)', () => {
  it('nome completo em maiúsculas', () => {
    expect(nomeCompleto(rafael)).toBe('RAFAEL DA SILVA');
    expect(nomeCompleto(joana)).toBe('JOANA DA SILVA');
  });

  it('linha turma - RM - período', () => {
    expect(linhaAluno(rafael)).toBe('7EF - RM 12567 - Matutino');
  });
});
