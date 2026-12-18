import {
  authReducer,
  initialAuthState,
} from '../src/features/auth/state/AuthContext';

const gustavo = {
  id: 1,
  primeiroNome: 'Gustavo',
  sobrenome: 'da Silva',
  quantidadeAlunos: 2,
};

describe('authReducer', () => {
  it('restoring -> signedOut sem sessão', () => {
    expect(
      authReducer(initialAuthState, { type: 'RESTORED', responsavel: null }),
    ).toEqual({ status: 'signedOut' });
  });

  it('restoring -> signedIn com sessão', () => {
    expect(
      authReducer(initialAuthState, { type: 'RESTORED', responsavel: gustavo }),
    ).toEqual({ status: 'signedIn', responsavel: gustavo });
  });

  it('signedOut -> signedIn ao entrar (FR-007)', () => {
    expect(
      authReducer(
        { status: 'signedOut' },
        { type: 'SIGNED_IN', responsavel: gustavo },
      ),
    ).toEqual({ status: 'signedIn', responsavel: gustavo });
  });

  it('signedIn -> signedOut ao sair', () => {
    expect(
      authReducer(
        { status: 'signedIn', responsavel: gustavo },
        { type: 'SIGNED_OUT' },
      ),
    ).toEqual({ status: 'signedOut' });
  });
});
