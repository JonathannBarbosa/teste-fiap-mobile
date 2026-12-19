import {
  clearSelectedStudent,
  restoreSelectedStudent,
  saveSelectedStudent,
  SELECTED_STUDENT_KEY,
} from '../src/features/student/selectedStudentStorage';
import { appStorage as storage } from '../src/storage/appStorage';
import { adelaide, gustavo, joana } from '../test/fixtures';

beforeEach(() => storage.clear());

describe('aluno selecionado lembrado (FR-011, FR-012)', () => {
  it('grava só responsavelId e rm', async () => {
    await saveSelectedStudent(1, 12568);
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toBe(
      '{"responsavelId":1,"rm":12568}',
    );
  });

  it('restaura o aluno lembrado do responsável', async () => {
    await saveSelectedStudent(1, 12568);
    expect(await restoreSelectedStudent(gustavo)).toEqual(joana);
  });

  it.each([
    ['JSON malformado', 'not-json'],
    ['outro responsável', '{"responsavelId":1,"rm":12567}'],
    ['rm fora da lista', '{"responsavelId":2,"rm":99999}'],
    ['formato errado', '{"rm":13752}'],
  ])('%s: devolve null e apaga a chave', async (_, raw) => {
    await storage.setItem(SELECTED_STUDENT_KEY, raw);
    expect(await restoreSelectedStudent(adelaide)).toBeNull();
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toBeNull();
  });

  it('sem lembrança devolve null', async () => {
    expect(await restoreSelectedStudent(gustavo)).toBeNull();
  });

  it('clearSelectedStudent apaga a chave', async () => {
    await saveSelectedStudent(1, 12567);
    await clearSelectedStudent();
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toBeNull();
  });
});
