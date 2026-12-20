import React from 'react';
import { Alert } from 'react-native';
import {
  act,
  fireEvent,
  render,
  screen,
} from '@testing-library/react-native';
import App from '../App';
import { SELECTED_STUDENT_KEY } from '../src/features/student/selectedStudentStorage';
import { appStorage as storage } from '../src/storage/appStorage';
import { gustavo, rafael } from '../test/fixtures';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
jest.mock('../src/features/auth/data/modo', () => ({
  modoDados: () => 'firebase',
}));
const mockRestaurar = jest.fn();
const mockRecarregar = jest.fn();
jest.mock('../src/features/auth/data/firebase', () => ({
  restaurar: () => mockRestaurar(),
  recarregar: () => mockRecarregar(),
  sair: () => Promise.resolve(),
  entrar: jest.fn(),
}));

beforeEach(async () => {
  jest.clearAllMocks();
  await storage.clear();
  await storage.setItem(SELECTED_STUDENT_KEY, '{"responsavelId":1,"rm":12567}');
});
afterEach(() => jest.restoreAllMocks());

// O ScrollView do Jest não desenha o RefreshControl: chama o onRefresh dele.
async function puxarParaAtualizar() {
  const scroll = screen.getByTestId('shell-scroll');
  await act(async () => {
    await scroll.props.refreshControl.props.onRefresh();
  });
}

describe('puxar para atualizar no Firebase (009 FR-004, FR-005)', () => {
  it('relê o responsável e atualiza a tela', async () => {
    mockRestaurar.mockResolvedValue(gustavo);
    mockRecarregar.mockResolvedValue({
      ...gustavo,
      alunos: [{ ...rafael, primeiroNome: 'Rafa' }, ...gustavo.alunos.slice(1)],
    });
    await render(<App />);
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    await puxarParaAtualizar();
    expect(mockRecarregar).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('RAFA')).toBeTruthy();
  });

  it('falha mantém os dados e avisa', async () => {
    mockRestaurar.mockResolvedValue(gustavo);
    mockRecarregar.mockRejectedValue(new Error('offline'));
    const alerta = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await render(<App />);
    await screen.findByTestId('header-student-name');
    await puxarParaAtualizar();
    expect(alerta).toHaveBeenCalledWith(
      'Não foi possível atualizar. Tente novamente.',
    );
    expect(screen.getByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(
      screen.getByTestId('shell-scroll').props.refreshControl.props.refreshing,
    ).toBe(false);
  });
});

describe('tentar novamente na restauração (009 FR-007)', () => {
  it('erro de rede mostra a tela com o botão; tentar de novo abre a casca', async () => {
    mockRestaurar
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(gustavo);
    await render(<App />);
    expect(await screen.findByTestId('data-error')).toBeTruthy();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
    await fireEvent.press(screen.getByTestId('data-error-retry'));
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(mockRestaurar).toHaveBeenCalledTimes(2);
  });

  it('sem sessão vai ao login, sem tela de erro', async () => {
    mockRestaurar.mockResolvedValue(null);
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });
});
