import {
  clearSession,
  restoreSession,
  saveSession,
  SESSION_KEY,
  sessionStorageForTests as storage,
} from '../src/features/auth/session/sessionStorage';

beforeEach(() => storage.clear());

describe('sessão persistida (FR-009, FR-010)', () => {
  it('grava só o id do responsável', async () => {
    await saveSession(1);
    expect(await storage.getItem(SESSION_KEY)).toBe('{"responsavelId":1}');
  });

  it('restaura o responsável público', async () => {
    await saveSession(1);
    expect(await restoreSession()).toEqual({
      id: 1,
      primeiroNome: 'Gustavo',
      sobrenome: 'da Silva',
      quantidadeAlunos: 2,
    });
  });

  it.each([
    ['id inexistente', '{"responsavelId":999}'],
    ['JSON malformado', 'not-json'],
    ['formato errado', '{"id":1}'],
  ])('%s: devolve null e apaga a sessão', async (_, raw) => {
    await storage.setItem(SESSION_KEY, raw);
    expect(await restoreSession()).toBeNull();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
  });

  it('sem sessão devolve null', async () => {
    expect(await restoreSession()).toBeNull();
  });

  it('clearSession remove a chave', async () => {
    await saveSession(1);
    await clearSession();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
  });
});
