import React from 'react';
import { TextInput } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { ThemeProvider } from '@shopify/restyle';
import theme from '../src/theme/theme';
import LoginScreen from '../src/features/auth/screens/LoginScreen';
import { authenticate } from '../src/features/auth/domain/authenticate';
import type { AuthResult } from '../src/features/auth/domain/authenticate';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../src/features/auth/domain/authenticate', () => ({
  authenticate: jest.fn(),
}));

const mockSignIn = jest.fn();
jest.mock('../src/features/auth/state/AuthContext', () => ({
  useAuth: () => ({ signIn: mockSignIn }),
}));

const mockedAuthenticate = authenticate as jest.MockedFunction<
  typeof authenticate
>;

const gustavo = {
  id: 1,
  primeiroNome: 'Gustavo',
  sobrenome: 'da Silva',
  quantidadeAlunos: 2,
};
const ERROR = 'Usuário ou senha inválida.\nPode tentar novamente?';

function deferred() {
  let resolve!: (r: AuthResult) => void;
  const promise = new Promise<AuthResult>(r => {
    resolve = r;
  });
  return { promise, resolve };
}

async function renderLogin() {
  await render(
    <ThemeProvider theme={theme}>
      <LoginScreen />
    </ThemeProvider>,
  );
}

const cpfInput = () => screen.getByTestId('login-cpf');
const senhaInput = () => screen.getByTestId('login-senha');
const submitButton = () => screen.getByTestId('login-submit');

async function fill(cpf: string, senha: string) {
  await fireEvent.changeText(cpfInput(), cpf);
  await fireEvent.changeText(senhaInput(), senha);
}

beforeEach(() => {
  mockedAuthenticate.mockReset();
  mockSignIn.mockReset();
});

describe('LoginScreen - US1', () => {
  it('aplica a máscara e descarta letras no CPF (FR-002)', async () => {
    await renderLogin();
    await fireEvent.changeText(cpfInput(), '96929456004a');
    expect(cpfInput().props.value).toBe('969.294.560-04');
  });

  it('mostra a senha como asteriscos, nunca em texto (FR-003)', async () => {
    await renderLogin();
    await fireEvent.changeText(senhaInput(), '123456');
    expect(screen.getByText('******')).toBeTruthy();
    expect(screen.queryByText('123456')).toBeNull();
  });

  it('habilita o botão só com CPF completo e senha (FR-004)', async () => {
    await renderLogin();
    expect(submitButton()).toBeDisabled();
    await fireEvent.changeText(cpfInput(), '96929456004');
    expect(submitButton()).toBeDisabled();
    await fireEvent.changeText(senhaInput(), '1');
    expect(submitButton()).toBeEnabled();
    await fireEvent.changeText(cpfInput(), '9692945600');
    expect(submitButton()).toBeDisabled();
  });

  it('leva o foco para a senha ao completar 11 dígitos (FR-015)', async () => {
    const focus = jest.spyOn(TextInput.prototype, 'focus');
    const senhaFocused = () =>
      focus.mock.contexts.some(
        c => (c as { props: { testID?: string } }).props.testID === 'login-senha',
      );
    try {
      await renderLogin();
      focus.mockClear();
      await fireEvent.changeText(cpfInput(), '9692945600');
      expect(senhaFocused()).toBe(false);
      await fireEvent.changeText(cpfInput(), '96929456004');
      expect(senhaFocused()).toBe(true);
    } finally {
      focus.mockRestore();
    }
  });

  it('entra com sucesso e ignora toques repetidos no carregamento (FR-005, FR-007)', async () => {
    const auth = deferred();
    mockedAuthenticate.mockReturnValue(auth.promise);
    await renderLogin();
    await fill('96929456004', '123456');

    await fireEvent.press(submitButton());
    await fireEvent.press(submitButton());
    expect(mockedAuthenticate).toHaveBeenCalledTimes(1);
    expect(mockedAuthenticate).toHaveBeenCalledWith('96929456004', '123456');
    expect(submitButton()).toBeDisabled();

    await act(async () => auth.resolve({ ok: true, responsavel: gustavo }));
    expect(mockSignIn).toHaveBeenCalledWith(gustavo);
  });

  it('"entrar" no teclado da senha faz o login quando habilitado (FR-015)', async () => {
    mockedAuthenticate.mockResolvedValue({ ok: true, responsavel: gustavo });
    await renderLogin();
    await fireEvent(senhaInput(), 'submitEditing');
    expect(mockedAuthenticate).not.toHaveBeenCalled();

    await fill('96929456004', '123456');
    await fireEvent(senhaInput(), 'submitEditing');
    expect(mockedAuthenticate).toHaveBeenCalledTimes(1);
  });

  it('o olho alterna entre ver e ocultar a senha (FR-016)', async () => {
    await renderLogin();
    await fireEvent.changeText(senhaInput(), '123456');
    const toggle = () => screen.getByTestId('login-senha-toggle');

    expect(screen.getByText('******')).toBeTruthy();
    expect(toggle()).toHaveAccessibleName('Mostrar senha');

    await fireEvent.press(toggle());
    expect(screen.queryByText('******')).toBeNull();
    expect(senhaInput().props.value).toBe('123456');
    expect(toggle()).toHaveAccessibleName('Ocultar senha');

    await fireEvent.press(toggle());
    expect(screen.getByText('******')).toBeTruthy();
  });

  it('não tem links de recuperação ou cadastro (FR-011)', async () => {
    await renderLogin();
    expect(screen.queryByText(/esqueci|recuperar|cadastr/i)).toBeNull();
  });
});

describe('LoginScreen - US2', () => {
  it('mostra a mensagem exata e não entra (FR-006)', async () => {
    mockedAuthenticate.mockResolvedValue({
      ok: false,
      reason: 'invalid_credentials',
    });
    await renderLogin();
    await fill('96929456004', 'errada');
    await fireEvent.press(submitButton());

    expect(screen.getByTestId('login-error')).toHaveTextContent(ERROR);
    expect(mockSignIn).not.toHaveBeenCalled();
    expect(submitButton()).toBeEnabled();
  });

  it.each([
    ['CPF', () => fireEvent.changeText(cpfInput(), '9692945600')],
    ['senha', () => fireEvent.changeText(senhaInput(), 'outra')],
  ])('editar %s esconde a mensagem (FR-008)', async (_, edit) => {
    mockedAuthenticate.mockResolvedValue({
      ok: false,
      reason: 'invalid_credentials',
    });
    await renderLogin();
    await fill('96929456004', 'errada');
    await fireEvent.press(submitButton());
    expect(screen.getByTestId('login-error')).toBeTruthy();

    await edit();
    expect(screen.queryByTestId('login-error')).toBeNull();
  });
});
