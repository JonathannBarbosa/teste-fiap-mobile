/**
 * @format
 */

import React from 'react';
import { AccessibilityInfo, Alert, BackHandler } from 'react-native';
import BootSplash from 'react-native-bootsplash';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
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

// Gustavo tem 2 alunos: sem aluno lembrado, a seleção abre após o login (005 FR-007).
async function gustavoComRafael() {
  await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
  await storage.setItem(SELECTED_STUDENT_KEY, '{"responsavelId":1,"rm":12567}');
}

// Captura os handlers do voltar do Android (BackHandler não tem mock no Jest).
function capturarVoltar() {
  type Handler = Parameters<typeof BackHandler.addEventListener>[1];
  const handlers: Handler[] = [];
  jest
    .spyOn(BackHandler, 'addEventListener')
    .mockImplementation((_evento, handler) => {
      handlers.push(handler);
      return {
        remove: () => {
          handlers.splice(handlers.indexOf(handler), 1);
        },
      };
    });
  return () => {
    for (let i = handlers.length - 1; i >= 0; i--) {
      if (handlers[i]({} as Parameters<Handler>[0])) {
        return;
      }
    }
  };
}

// Responde ao alerta "Sair da conta?" tocando no botão indicado (009 FR-001, FR-002).
function responderAlerta(botao: 'Sair' | 'Cancelar') {
  return jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, botoes) => {
    botoes?.find(b => b.text === botao)?.onPress?.();
  });
}

afterEach(() => jest.restoreAllMocks());

describe('App: sessão persistida (FR-009 da 001)', () => {
  it('sem sessão mostra o login', async () => {
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('com sessão válida abre a casca sem pedir login', async () => {
    await gustavoComRafael();
    await render(<App />);
    expect(await screen.findByTestId('shell-header')).toBeTruthy();
    expect(screen.queryByTestId('login-cpf')).toBeNull();
  });
});

describe('App: abas (FR-005, FR-013)', () => {
  it('AGENDA ao entrar; troca para BOLETIM e volta', async () => {
    await gustavoComRafael();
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
    await gustavoComRafael();
    const { unmount } = await render(<App />);
    await screen.findByTestId('header-student-name');
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).not.toBeNull();
    const alerta = responderAlerta('Sair');
    await fireEvent.press(screen.getByTestId('header-sign-out'));
    expect(alerta).toHaveBeenCalledWith(
      'Sair da conta?',
      undefined,
      expect.any(Array),
      { cancelable: true },
    );
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toBeNull();
    await unmount();
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
  });

  it('SAIR com Cancelar mantém a sessão (009 FR-001)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await screen.findByTestId('header-student-name');
    responderAlerta('Cancelar');
    await fireEvent.press(screen.getByTestId('header-sign-out'));
    expect(screen.getByTestId('header-student-name')).toBeTruthy();
    expect(await storage.getItem(SESSION_KEY)).not.toBeNull();
  });

  it('reabre com o aluno lembrado (Joana)', async () => {
    await gustavoComRafael();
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
    await gustavoComRafael();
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

  it('no dia sem aulas, VER PRÓXIMO DIA COM AULAS vai para 17 (009 FR-021)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('agenda-next-day'));
    expect(screen.getByTestId('agenda-day-selector')).toHaveTextContent(
      '17 de março, segunda-feira',
    );
    expect(screen.getByTestId('agenda-lesson-0')).toBeTruthy();
    // No último dia (22, sábado) não há próximo dia com aulas: sem atalho.
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-22'));
    expect(screen.getByTestId('agenda-empty')).toBeTruthy();
    expect(screen.queryByTestId('agenda-next-day')).toBeNull();
  });

  it('reabrir o app volta ao dia inicial', async () => {
    await gustavoComRafael();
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
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    expect(screen.getByTestId('boletim-year-selector')).toHaveTextContent(
      '7EF - 2025',
    );
    await fireEvent.press(screen.getByTestId('boletim-trimester-1'));
    await fireEvent.press(screen.getByTestId('boletim-subject-1-0'));
    expect(
      screen.getByTestId('boletim-grade-1-0', { includeHiddenElements: true }),
    ).toHaveTextContent('Nota:9,5');
    expect(
      screen.getByTestId('boletim-absences-1-0', {
        includeHiddenElements: true,
      }),
    ).toHaveTextContent('Faltas: 0');
    await fireEvent.press(screen.getByTestId('boletim-trimester-2'));
    await fireEvent.press(screen.getByTestId('boletim-subject-2-0'));
    expect(
      screen.getByTestId('boletim-grade-2-0', { includeHiddenElements: true }),
    ).toHaveTextContent('Nota:-');
    expect(
      screen.getByTestId('boletim-grade-1-0', { includeHiddenElements: true }),
    ).toBeTruthy();
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(
      screen.getByTestId('boletim-grade-1-0', { includeHiddenElements: true }),
    ).toHaveTextContent('Nota:9,5');
    expect(
      screen.getByTestId('boletim-grade-2-0', { includeHiddenElements: true }),
    ).toBeTruthy();
  });

  it('o cabeçalho rola junto com o conteúdo (FR-010)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    const scroll = screen.getByTestId('shell-scroll');
    expect(within(scroll).getByTestId('shell-header')).toBeTruthy();
    expect(within(scroll).queryByTestId('tab-boletim')).toBeNull();
  });

  it('reabrir o app volta ao ano mais recente com tudo fechado', async () => {
    await gustavoComRafael();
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
    await gustavoComRafael();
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
    await gustavoComRafael();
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

describe('App: seleção do aluno (005)', () => {
  afterEach(() => jest.restoreAllMocks());

  it('Gustavo sem lembrado vê a seleção sem FECHAR, cabeçalho ou rodapé e escolhe Rafael (FR-007, FR-009, FR-012)', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    expect(await screen.findByTestId('student-select')).toBeTruthy();
    expect(screen.queryByTestId('student-select-close')).toBeNull();
    expect(screen.queryByTestId('shell-header')).toBeNull();
    expect(screen.queryByTestId('tab-agenda')).toBeNull();
    await fireEvent.press(screen.getByTestId('student-card-12567'));
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(screen.getByTestId('page-title')).toHaveTextContent('AGENDA');
    expect(await storage.getItem(SELECTED_STUDENT_KEY)).toContain('12567');
  });

  it('Adelaide vai direto à agenda de Bianca (FR-008)', async () => {
    await storage.setItem(SESSION_KEY, '{"responsavelId":2}');
    await render(<App />);
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'BIANCA',
    );
    expect(screen.queryByTestId('student-select')).toBeNull();
  });

  it('voltar do Android na seleção após o login pede confirmação e sai (FR-013, 009 FR-002)', async () => {
    const voltar = capturarVoltar();
    await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
    await render(<App />);
    await screen.findByTestId('student-select');
    const alerta = responderAlerta('Sair');
    await act(async () => voltar());
    expect(alerta).toHaveBeenCalledTimes(1);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
    expect(await storage.getItem(SESSION_KEY)).toBeNull();
  });

  it('voltar do Android no BOLETIM vai à AGENDA; na AGENDA não sai (009 FR-003)', async () => {
    const voltar = capturarVoltar();
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    await act(async () => voltar());
    expect(screen.getByTestId('page-title')).toHaveTextContent('AGENDA');
    const alerta = jest.spyOn(Alert, 'alert');
    await act(async () => voltar());
    expect(alerta).not.toHaveBeenCalled();
    expect(screen.getByTestId('page-title')).toHaveTextContent('AGENDA');
    expect(await storage.getItem(SESSION_KEY)).not.toBeNull();
  });

  it('toque fora da lista de dias fecha a lista (009 FR-010)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('agenda-day-selector'));
    expect(screen.getByTestId('agenda-day-list')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('agenda-day-backdrop'));
    await waitFor(() =>
      expect(screen.queryByTestId('agenda-day-list')).toBeNull(),
    );
    expect(screen.getByTestId('agenda-day-selector')).toHaveTextContent(
      '16 de março, domingo',
    );
  });

  it('sem Firebase não há puxar para atualizar (009 FR-004)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await screen.findByTestId('header-student-name');
    expect(screen.queryByTestId('shell-refresh')).toBeNull();
  });

  it('TROCAR PERFIL destaca o atual; FECHAR mantém aluno e aba (FR-003, FR-006)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    await fireEvent.press(screen.getByTestId('header-switch-profile'));
    expect(await screen.findByTestId('student-card-12567')).toBeSelected();
    await fireEvent.press(screen.getByTestId('student-select-close'));
    await waitFor(() =>
      expect(screen.queryByTestId('student-select')).toBeNull(),
    );
    expect(screen.getByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(screen.getByTestId('page-title')).toHaveTextContent('BOLETIM');
  });

  it('voltar do Android com a tela aberta por TROCAR PERFIL equivale a FECHAR (FR-013)', async () => {
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('header-switch-profile'));
    await screen.findByTestId('student-select');
    // No Android, o voltar do sistema chega ao Modal como onRequestClose.
    await fireEvent(screen.getByTestId('student-select-modal'), 'requestClose');
    await waitFor(() =>
      expect(screen.queryByTestId('student-select')).toBeNull(),
    );
    expect(screen.getByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(await storage.getItem(SESSION_KEY)).not.toBeNull();
  });

  it('escolher Joana troca o cabeçalho, mantém a aba e reinicia dia e ano (FR-004, FR-005, SC-002, SC-003)', async () => {
    const anunciar = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    await gustavoComRafael();
    await render(<App />);
    await fireEvent.press(await screen.findByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-17'));
    await fireEvent.press(screen.getByTestId('header-switch-profile'));
    await fireEvent.press(await screen.findByTestId('student-card-12568'));
    await waitFor(() =>
      expect(screen.queryByTestId('student-select')).toBeNull(),
    );
    expect(screen.getByTestId('header-student-name')).toHaveTextContent(
      'JOANA',
    );
    expect(screen.getByTestId('header-student-info')).toHaveTextContent(
      '2EM - RM 12568 - Matutino',
    );
    expect(screen.getByTestId('page-title')).toHaveTextContent('AGENDA');
    expect(screen.getByTestId('agenda-day-selector')).toHaveTextContent(
      '16 de março, domingo',
    );
    // O leitor de tela ouve a troca (009 FR-013).
    expect(anunciar).toHaveBeenCalledWith('Mostrando Joana');
  });
});

describe('App: splash screen (006)', () => {
  afterEach(() => jest.restoreAllMocks());

  it('esconde a splash com fade uma vez, depois de ler a sessão (FR-003, FR-004, FR-005)', async () => {
    jest.mocked(BootSplash.hide).mockClear();
    await render(<App />);
    expect(await screen.findByTestId('login-cpf')).toBeTruthy();
    await waitFor(() => expect(BootSplash.hide).toHaveBeenCalledTimes(1), {
      timeout: 3000,
    });
    expect(BootSplash.hide).toHaveBeenCalledWith({ fade: true });
  });

  it('com Reduzir movimento, esconde sem fade (FR-005)', async () => {
    jest.mocked(BootSplash.hide).mockClear();
    jest
      .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
      .mockResolvedValue(true);
    await render(<App />);
    await screen.findByTestId('login-cpf');
    await waitFor(
      () => expect(BootSplash.hide).toHaveBeenCalledWith({ fade: false }),
      { timeout: 3000 },
    );
  });
});
