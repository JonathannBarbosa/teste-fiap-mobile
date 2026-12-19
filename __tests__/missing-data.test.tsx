import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ResponsavelPublico } from '../src/features/auth/data/responsaveis';
import { AuthProvider } from '../src/features/auth/state/AuthContext';
import AuthenticatedShell from '../src/features/shell/AuthenticatedShell';
import { SelectedStudentProvider } from '../src/features/student/SelectedStudentContext';
import { appStorage } from '../src/storage/appStorage';
import theme from '../src/theme/theme';
import { adelaide, bianca } from '../test/fixtures';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(() => appStorage.clear());

async function renderCasca(responsavel: ResponsavelPublico) {
  await render(
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <SelectedStudentProvider responsavel={responsavel}>
          <AuthenticatedShell responsavel={responsavel} />
        </SelectedStudentProvider>
      </AuthProvider>
    </ThemeProvider>,
  );
}

const SEM_ALUNOS = 'Nenhum aluno vinculado a este responsável.';

describe('responsável sem alunos (007 FR-001, FR-002)', () => {
  it('agenda e boletim mostram a mensagem; cabeçalho sem aluno e sem TROCAR PERFIL', async () => {
    await renderCasca({ ...adelaide, alunos: [] });
    expect(await screen.findByTestId('empty-message')).toHaveTextContent(
      SEM_ALUNOS,
    );
    expect(screen.queryByTestId('header-student-name')).toBeNull();
    expect(screen.queryByTestId('header-switch-profile')).toBeNull();
    expect(screen.queryByTestId('student-select')).toBeNull();
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(screen.getByTestId('empty-message')).toHaveTextContent(SEM_ALUNOS);
  });
});

describe('aluno sem agenda ou boletim (007 FR-003, FR-004)', () => {
  it('sem agenda: Sem aulas neste dia, sem seletor', async () => {
    await renderCasca({ ...adelaide, alunos: [{ ...bianca, agenda: [] }] });
    expect(await screen.findByTestId('agenda-empty')).toBeTruthy();
    expect(screen.queryByTestId('agenda-day-selector')).toBeNull();
  });

  it('sem boletim: Boletim indisponível., sem seletor', async () => {
    await renderCasca({ ...adelaide, alunos: [{ ...bianca, boletim: [] }] });
    await fireEvent.press(await screen.findByTestId('tab-boletim'));
    expect(screen.getByTestId('empty-message')).toHaveTextContent(
      'Boletim indisponível.',
    );
    expect(screen.queryByTestId('boletim-year-selector')).toBeNull();
  });
});
