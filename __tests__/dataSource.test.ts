import { entrar } from '../src/features/auth/data/dataSource';
import { authenticate } from '../src/features/auth/domain/authenticate';

const mockFirebaseEntrar = jest.fn();
jest.mock('../src/features/auth/data/modo', () => ({
  modoDados: () => 'firebase',
}));
jest.mock('../src/features/auth/data/firebase', () => ({
  entrar: (...args: unknown[]) => mockFirebaseEntrar(...args),
}));
jest.mock('../src/features/auth/domain/authenticate', () => ({
  authenticate: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
  mockFirebaseEntrar.mockResolvedValue({
    ok: false,
    reason: 'invalid_credentials',
  });
});

describe('entrar no modo firebase (008 FR-001, FR-011)', () => {
  it('CPF vira o e-mail interno da conta de CPF, sem consulta antes', async () => {
    await entrar('cpf', '96929456004', '123456');
    expect(mockFirebaseEntrar).toHaveBeenCalledWith(
      '96929456004@cpf.fiapschool.app',
      '123456',
    );
    expect(authenticate).not.toHaveBeenCalled();
  });

  it('CPF inválido nem chega ao Firebase', async () => {
    expect(await entrar('cpf', '11111111111', '123456')).toEqual({
      ok: false,
      reason: 'invalid_credentials',
    });
    expect(mockFirebaseEntrar).not.toHaveBeenCalled();
  });

  it('e-mail vai direto ao Firebase Auth', async () => {
    await entrar('email', 'gustavo@example.com', '123456');
    expect(mockFirebaseEntrar).toHaveBeenCalledWith(
      'gustavo@example.com',
      '123456',
    );
  });
});
