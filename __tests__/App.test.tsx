/**
 * @format
 */

import React from 'react';
import {
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react-native';
import App from '../App';
import { SESSION_KEY } from '../src/features/auth/session/sessionStorage';
import { SELECTED_STUDENT_KEY } from '../src/features/student/selectedStudentStorage';
import { appStorage as storage } from '../src/storage/appStorage';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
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
    expect(await screen.findByTestId('page-title')).toHaveTextContent('AGENDA');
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

describe('App: agenda (003-agenda FR-001, FR-006, FR-007, FR-012)', () => {
  it('Gustavo começa no dia 16 sem aulas, escolhe 17 e mantém o dia entre abas', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    expect(await screen.findByTestId('agenda-day-selector')).toHaveTextContent(
      '16 de março, domingo',
    );
    expect(screen.getByTestId('agenda-empty')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-17'));
    expect(screen.getByTestId('agenda-lesson-0')).toHaveTextContent(
      '07:15 - 08:00Matemática I',
    );
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(screen.queryByTestId('agenda-day-selector')).toBeNull();
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    expect(screen.getByTestId('agenda-day-selector')).toHaveTextContent(
      '17 de março, segunda-feira',
    );
  });

  it('reabrir o app volta ao dia inicial', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    const { unmount } = await render(<App />);
    await fireEvent.press(await screen.findByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-17'));
    await unmount();
    await render(<App />);
    expect(await screen.findByTestId('agenda-day-selector')).toHaveTextContent(
      '16 de março, domingo',
    );
  });

  it('Adelaide vê Bianca em 17/03 começando por Língua Portuguesa às 13:15', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":2}');
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-17'));
    expect(screen.getByTestId('agenda-lesson-0')).toHaveTextContent(
      '13:15 - 14:00Língua Portuguesa',
    );
  });
});

describe('App: boletim (004-boletim FR-004, FR-008, FR-010, FR-013)', () => {
  it('Gustavo abre trimestres e disciplinas e mantém tudo entre abas', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    expect(screen.getByTestId('boletim-year-selector')).toHaveTextContent(
      '7EF - 2025',
    );
    await fireEvent.press(screen.getByTestId('boletim-trimester-1'));
    await fireEvent.press(screen.getByTestId('boletim-subject-1-0'));
    expect(screen.getByTestId('boletim-grade-1-0')).toHaveTextContent(
      'Nota:9,5',
    );
    expect(screen.getByTestId('boletim-absences-1-0')).toHaveTextContent(
      'Faltas:0',
    );
    await fireEvent.press(screen.getByTestId('boletim-trimester-2'));
    await fireEvent.press(screen.getByTestId('boletim-subject-2-0'));
    expect(screen.getByTestId('boletim-grade-2-0')).toHaveTextContent('Nota:-');
    expect(screen.getByTestId('boletim-grade-1-0')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(screen.getByTestId('boletim-grade-1-0')).toHaveTextContent(
      'Nota:9,5',
    );
    expect(screen.getByTestId('boletim-grade-2-0')).toBeTruthy();
  });

  it('o cabeçalho rola junto com o conteúdo (FR-010)', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    const scroll = screen.getByTestId('shell-scroll');
    expect(within(scroll).getByTestId('shell-header')).toBeTruthy();
    expect(within(scroll).queryByTestId('tab-boletim')).toBeNull();
  });

  it('reabrir o app volta ao ano mais recente com tudo fechado', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    const { unmount } = await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    await fireEvent.press(screen.getByTestId('boletim-trimester-1'));
    await unmount();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    expect(screen.getByTestId('boletim-trimester-1')).toBeCollapsed();
    expect(screen.queryByTestId('boletim-subject-1-0')).toBeNull();
  });

  it('Rafael escolhe 2024 e o ano continua ao voltar da agenda (bônus)', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    await fireEvent.press(screen.getByTestId('boletim-year-2024'));
    expect(screen.getByTestId('boletim-year-selector')).toHaveTextContent(
      '6EF - 2024',
    );
    expect(screen.getByTestId('boletim-trimester-1')).toBeCollapsed();
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(screen.getByTestId('boletim-year-selector')).toHaveTextContent(
      '6EF - 2024',
    );
  });

  it('Joana só tem 2025', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await storage.setItem(
      SELECTED_STUDENT_KEY,
      '{"responsavelId":1,"rm":12568}',
    );
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    expect(screen.getByTestId('boletim-year-list')).toHaveTextContent(
      '2EM - 2025',
    );
    expect(screen.queryByTestId('boletim-year-2024')).toBeNull();
  });
});
