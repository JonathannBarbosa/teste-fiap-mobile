import React from 'react';
import { render } from '@testing-library/react-native';
import {
  authReducer,
  initialAuthState,
  useAuth,
} from '../src/features/auth/state/AuthContext';

import { gustavo } from '../test/fixtures';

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

describe('authReducer e useAuth: casos de borda', () => {
  it('ação desconhecida mantém o estado', () => {
    expect(authReducer(initialAuthState, { type: 'X' } as never)).toBe(
      initialAuthState,
    );
  });

  it('useAuth fora do AuthProvider lança erro', async () => {
    function Usa() {
      useAuth();
      return null;
    }
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Usa />)).rejects.toThrow(
      'useAuth precisa estar dentro de AuthProvider',
    );
    spy.mockRestore();
  });
});
