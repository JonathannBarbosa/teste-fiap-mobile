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

async function escolherEmail() {
  await fireEvent.press(screen.getByTestId('login-tipo-email'));
}

async function preencher(email: string, senha: string) {
  await fireEvent.changeText(screen.getByTestId('login-email'), email);
  await fireEvent.changeText(screen.getByTestId('login-senha'), senha);
}

beforeEach(() => jest.clearAllMocks());

describe('seletor CPF | E-MAIL no modo firebase (008 FR-001)', () => {
  it('começa em CPF, como no Figma', async () => {
    await renderLogin();
    expect(screen.getByTestId('login-cpf')).toBeTruthy();
    expect(screen.getByTestId('login-tipo-cpf')).toBeSelected();
    expect(screen.getByTestId('login-tipo-email')).not.toBeSelected();
  });

  it('entra por CPF com o CPF só em dígitos', async () => {
    mockedEntrar.mockResolvedValue({ ok: true, responsavel: gustavo });
    await renderLogin();
    await fireEvent.changeText(
      screen.getByTestId('login-cpf'),
      '969.294.560-04',
    );
    await fireEvent.changeText(screen.getByTestId('login-senha'), '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(mockedEntrar).toHaveBeenCalledWith('cpf', '96929456004', '123456');
  });
});

describe('login por e-mail no modo firebase (008 FR-001, FR-004)', () => {
  it('mostra E-MAIL no lugar de CPF, com teclado de e-mail', async () => {
    await renderLogin();
    await escolherEmail();
    expect(screen.getByTestId('login-tipo-email')).toBeSelected();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
    expect(screen.getByTestId('login-email').props.keyboardType).toBe(
      'email-address',
    );
    expect(screen.getByTestId('login-email').props.autoCapitalize).toBe('none');
  });

  it('só habilita o botão com e-mail válido e senha', async () => {
    await renderLogin();
    await escolherEmail();
    await preencher('gustavo@', '123456');
    expect(screen.getByTestId('login-submit')).toBeDisabled();
    await preencher('gustavo@example.com', '123456');
    expect(screen.getByTestId('login-submit')).toBeEnabled();
  });

  it('entra com e-mail e senha', async () => {
    mockedEntrar.mockResolvedValue({ ok: true, responsavel: gustavo });
    await renderLogin();
    await escolherEmail();
    await preencher('gustavo@example.com', '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(mockedEntrar).toHaveBeenCalledWith(
      'email',
      'gustavo@example.com',
      '123456',
    );
    expect(mockSignIn).toHaveBeenCalledWith(gustavo);
  });

  it('credencial inválida mostra a mensagem do Figma', async () => {
    mockedEntrar.mockResolvedValue({
      ok: false,
      reason: 'invalid_credentials',
    });
    await renderLogin();
    await escolherEmail();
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
    await escolherEmail();
    await preencher('gustavo@example.com', '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(screen.getByTestId('login-error')).toHaveTextContent(
      'Sem conexão. Tente novamente.',
    );
  });

  it('muitas tentativas mostra a mensagem própria (009 FR-024)', async () => {
    mockedEntrar.mockResolvedValue({ ok: false, reason: 'too_many_attempts' });
    await renderLogin();
    await escolherEmail();
    await preencher('gustavo@example.com', '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(screen.getByTestId('login-error')).toHaveTextContent(
      'Muitas tentativas.\nAguarde alguns minutos e tente novamente.',
    );
  });
});

describe('lembrar o tipo de login (009 FR-018)', () => {
  const { appStorage } = require('../src/storage/appStorage');
  beforeEach(() => appStorage.clear());

  it('abre no último tipo usado e grava o tipo após entrar', async () => {
    await appStorage.setItem('tipoLogin', 'email');
    await renderLogin();
    expect(await screen.findByTestId('login-email')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('login-tipo-cpf'));
    mockedEntrar.mockResolvedValue({ ok: true, responsavel: gustavo });
    await fireEvent.changeText(
      screen.getByTestId('login-cpf'),
      '969.294.560-04',
    );
    await fireEvent.changeText(screen.getByTestId('login-senha'), '123456');
    await act(async () => {
      await fireEvent.press(screen.getByTestId('login-submit'));
    });
    expect(await appStorage.getItem('tipoLogin')).toBe('cpf');
  });

  it('valor inválido guardado: abre em CPF', async () => {
    await appStorage.setItem('tipoLogin', 'outro');
    await renderLogin();
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('campos avisam o gerenciador de senhas (009 FR-017)', async () => {
    await renderLogin();
    expect(screen.getByTestId('login-cpf').props.autoComplete).toBe('username');
    expect(screen.getByTestId('login-senha').props.autoComplete).toBe(
      'current-password',
    );
  });
});
