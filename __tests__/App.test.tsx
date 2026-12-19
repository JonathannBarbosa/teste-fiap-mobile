/**
 * @format
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import { SESSION_KEY } from '../src/features/auth/session/sessionStorage';
import { SELECTED_STUDENT_KEY } from '../src/features/student/selectedStudentStorage';
import { appStorage as storage } from '../src/storage/appStorage';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(() => storage.clear());

describe('App: sessão persistida (FR-009 da 001)', () => {
  it('sem sessão mostra o login', async () => {
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('com sessão válida abre a casca sem pedir login', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    expect(await screen.findByTestId('shell-header')).toBeTruthy();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
  });
});

describe('App: abas (FR-005, FR-013)', () => {
  it('AGENDA ao entrar; troca para BOLETIM e volta', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    expect(await screen.findByTestId('page-title')).toHaveTextContent(
      'AGENDA',
    );
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(screen.getByTestId('page-title')).toHaveTextContent('BOLETIM');
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    expect(screen.getByTestId('page-title')).toHaveTextContent('AGENDA');
  });
});

describe('App: SAIR e aluno lembrado (FR-004, FR-011, FR-012, SC-003)', () => {
  it('SAIR volta ao login e apaga sessão e aluno lembrado', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    const { unmount } = await render(<App />);
    await screen.findByTestId('header-student-name');
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).not.toBeNull();
    await fireEvent.press(screen.getByTestId('header-sign-out'));
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toBeNull();
    await unmount();
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('reabre com o aluno lembrado (Joana)', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await storage.setItem(
      SELECTED_STUDENT_KEY,
      '{"responsavelId":1,"rm":12568}',
    );
    await render(<App />);
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'JOANA',
    );
    expect(screen.getByTestId('header-student-info')).toHaveTextContent(
      '2EM - RM 12568 - Matutino',
    );
  });
});
