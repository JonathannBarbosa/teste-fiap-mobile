import { gustavo } from '../test/fixtures';

const mockSignIn = jest.fn();
const mockSignOut = jest.fn();
const mockAuth: {
  currentUser: { uid: string } | null;
  authStateReady: jest.Mock;
} = {
  currentUser: null,
  authStateReady: jest.fn(() => Promise.resolve()),
};
const mockGetDoc = jest.fn();

jest.mock('firebase/app', () => ({
  getApps: () => [],
  getApp: () => ({}),
  initializeApp: () => ({}),
}));
jest.mock('@firebase/auth', () => ({
  initializeAuth: () => mockAuth,
  getAuth: () => mockAuth,
  getReactNativePersistence: () => ({}),
  signInWithEmailAndPassword: (...args: unknown[]) => mockSignIn(...args),
  signOut: (...args: unknown[]) => mockSignOut(...args),
}));
jest.mock('firebase/firestore', () => ({
  getFirestore: () => ({}),
  doc: (_db: unknown, colecao: string, id: string) => `${colecao}/${id}`,
  getDoc: (ref: string) => mockGetDoc(ref),
}));

import {
  entrar,
  recarregar,
  restaurar,
  sair,
} from '../src/features/auth/data/firebase';

// Documento do Firestore: mesmo formato do JSON, sem CPF e senha (research R4).
const documento = {
  id: gustavo.id,
  primeiroNome: gustavo.primeiroNome,
  sobrenome: gustavo.sobrenome,
  alunos: gustavo.alunos,
};

const snap = (data: unknown) => ({
  exists: () => data !== undefined,
  data: () => data,
});

beforeEach(() => {
  jest.clearAllMocks();
  mockAuth.currentUser = null;
});

describe('entrar (008 FR-001, FR-004, FR-008)', () => {
  it('devolve o responsável do documento responsaveis/{uid}', async () => {
    mockSignIn.mockResolvedValue({ user: { uid: 'u1' } });
    mockGetDoc.mockResolvedValue(snap(documento));
    const result = await entrar(' gustavo@example.com ', '123456');
    expect(mockSignIn).toHaveBeenCalledWith(
      mockAuth,
      'gustavo@example.com',
      '123456',
    );
    expect(mockGetDoc).toHaveBeenCalledWith('responsaveis/u1');
    expect(result).toEqual({
      ok: true,
      responsavel: expect.objectContaining({
        id: gustavo.id,
        primeiroNome: 'Gustavo',
      }),
    });
  });

  it.each([
    'auth/invalid-credential',
    'auth/wrong-password',
    'auth/invalid-email',
  ])('%s vira credencial inválida', async code => {
    mockSignIn.mockRejectedValue({ code });
    expect(await entrar('x@y.z', '1')).toEqual({
      ok: false,
      reason: 'invalid_credentials',
    });
  });

  it('falha de rede vira network', async () => {
    mockSignIn.mockRejectedValue({ code: 'auth/network-request-failed' });
    expect(await entrar('x@y.z', '1')).toEqual({
      ok: false,
      reason: 'network',
    });
  });

  it('sem documento válido sai da conta e trata como credencial inválida', async () => {
    mockSignIn.mockResolvedValue({ user: { uid: 'u1' } });
    mockGetDoc.mockResolvedValue(snap(undefined));
    expect(await entrar('x@y.z', '1')).toEqual({
      ok: false,
      reason: 'invalid_credentials',
    });
    expect(mockSignOut).toHaveBeenCalled();
  });

  it('documento fora do formato também é recusado', async () => {
    mockSignIn.mockResolvedValue({ user: { uid: 'u1' } });
    mockGetDoc.mockResolvedValue(snap({ id: 'x' }));
    expect(await entrar('x@y.z', '1')).toEqual({
      ok: false,
      reason: 'invalid_credentials',
    });
  });
});

describe('restaurar e sair (008 FR-005)', () => {
  it('sem usuário salvo devolve null', async () => {
    expect(await restaurar()).toBeNull();
  });

  it('com usuário salvo lê o documento dele', async () => {
    mockAuth.currentUser = { uid: 'u1' };
    mockGetDoc.mockResolvedValue(snap(documento));
    expect(await restaurar()).toEqual(
      expect.objectContaining({ id: gustavo.id }),
    );
  });

  it('erro ao ler o documento sobe para tentar de novo (009 FR-007)', async () => {
    mockAuth.currentUser = { uid: 'u1' };
    mockGetDoc.mockRejectedValue(new Error('offline'));
    await expect(restaurar()).rejects.toThrow('offline');
  });

  it('sem documento devolve null (vai ao login)', async () => {
    mockAuth.currentUser = { uid: 'u1' };
    mockGetDoc.mockResolvedValue(snap(undefined));
    expect(await restaurar()).toBeNull();
  });

  it('sair encerra a sessão do Firebase', async () => {
    await sair();
    expect(mockSignOut).toHaveBeenCalledWith(mockAuth);
  });
});

describe('recarregar (009 FR-004, FR-005)', () => {
  it('relê o documento do usuário atual', async () => {
    mockAuth.currentUser = { uid: 'u1' };
    mockGetDoc.mockResolvedValue(snap(documento));
    expect(await recarregar()).toEqual(
      expect.objectContaining({ id: gustavo.id }),
    );
    expect(mockGetDoc).toHaveBeenCalledWith('responsaveis/u1');
  });

  it('sem sessão, sem documento ou sem rede rejeita', async () => {
    await expect(recarregar()).rejects.toThrow();
    mockAuth.currentUser = { uid: 'u1' };
    mockGetDoc.mockResolvedValue(snap(undefined));
    await expect(recarregar()).rejects.toThrow();
    mockGetDoc.mockRejectedValue(new Error('offline'));
    await expect(recarregar()).rejects.toThrow('offline');
  });
});
