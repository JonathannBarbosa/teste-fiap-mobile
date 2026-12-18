/**
 * @format
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import {
  SESSION_KEY,
  sessionStorageForTests as storage,
} from '../src/features/auth/session/sessionStorage';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(() => storage.clear());

describe('App: sessão persistida (FR-009)', () => {
  it('sem sessão mostra o login', async () => {
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('com sessão válida abre a tela provisória sem pedir login', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    expect(await screen.findByText('Gustavo da Silva')).toBeTruthy();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
  });

  it('"SAIR" volta ao login e apaga a sessão', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":2}');
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('placeholder-signout'));
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
  });
});
