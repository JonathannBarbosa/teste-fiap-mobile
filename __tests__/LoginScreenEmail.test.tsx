import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { ThemeProvider } from '@shopify/restyle';
import theme from '../src/theme/theme';
import LoginScreen from '../src/features/auth/screens/LoginScreen';
import { entrar } from '../src/features/auth/data/dataSource';
import { gustavo } from '../test/fixtures';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../src/features/auth/data/dataSource', () => ({
  modoDados: () => 'firebase',
  entrar: jest.fn(),
}));

const mockSignIn = jest.fn();
jest.mock('../src/features/auth/state/AuthContext', () => ({
  useAuth: () => ({ signIn: mockSignIn }),
}));

const mockedEntrar = entrar as jest.MockedFunction<typeof entrar>;

async function renderLogin() {
  await render(
    <ThemeProvider theme={theme}>
      <LoginScreen />
    </ThemeProvider>,
  );
}

async function preencher(email: string, senha: string) {
  await fireEvent.changeText(screen.getByTestId('login-email'), email);
  await fireEvent.changeText(screen.getByTestId('login-senha'), senha);
}

beforeEach(() => jest.clearAllMocks());

describe('login por e-mail no modo firebase (008 FR-004)', () => {
  it('mostra E-MAIL no lugar de CPF, com teclado de e-mail', async () => {
    await renderLogin();
    expect(screen.getByText('E-MAIL')).toBeTruthy();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
    expect(screen.getByTestId('login-email').props.keyboardType).toBe(
      'email-address',
    );
    expect(screen.getByTestId('login-email').props.autoCapitalize).toBe('none');
  });

  it('só habilita o botão com e-mail válido e senha', async () => {
    await renderLogin();
    await preencher('gustavo@', '123456');
    expect(screen.getByTestId('login-submit')).toBeDisabled();
    await preencher('gustavo@example.com', '123456');
    expect(screen.getByTestId('login-submit')).toBeEnabled();
  });

  it('entra com e-mail e senha', async () => {
    mockedEntrar.mockResolvedValue({ ok: true, responsavel: gustavo });
    await renderLogin();
    await preencher('gustavo@example.com', '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(mockedEntrar).toHaveBeenCalledWith('gustavo@example.com', '123456');
    expect(mockSignIn).toHaveBeenCalledWith(gustavo);
  });

  it('credencial inválida mostra a mensagem do Figma', async () => {
    mockedEntrar.mockResolvedValue({
      ok: false,
      reason: 'invalid_credentials',
    });
    await renderLogin();
    await preencher('gustavo@example.com', 'errada');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(screen.getByTestId('login-error')).toHaveTextContent(
      'Usuário ou senha inválida.\nPode tentar novamente?',
    );
  });

  it('falha de rede mostra "Sem conexão. Tente novamente." (FR-008)', async () => {
    mockedEntrar.mockResolvedValue({ ok: false, reason: 'network' });
    await renderLogin();
    await preencher('gustavo@example.com', '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(screen.getByTestId('login-error')).toHaveTextContent(
      'Sem conexão. Tente novamente.',
    );
  });
});
