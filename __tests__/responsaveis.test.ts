import {
  findById,
  toPublico,
} from '../src/features/auth/data/responsaveis';
import { adelaide, gustavo } from '../test/fixtures';

describe('toPublico com alunos (data-model 002)', () => {
  it('Gustavo tem Rafael e Joana; Adelaide tem Bianca', () => {
    expect(toPublico(findById(1)!)).toEqual(gustavo);
    expect(toPublico(findById(2)!)).toEqual(adelaide);
  });

  it('não expõe CPF, senha, agenda nem boletim', () => {
    const publico = toPublico(findById(1)!);
    const json = JSON.stringify(publico);
    for (const campo of ['cpf', 'senha', 'agenda', 'boletim']) {
      expect(json).not.toContain(`"${campo}"`);
    }
  });
});
