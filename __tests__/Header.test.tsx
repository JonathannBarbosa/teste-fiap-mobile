import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ResponsavelPublico } from '../src/features/auth/data/responsaveis';
import Header from '../src/features/shell/Header';
import { SelectedStudentProvider } from '../src/features/student/SelectedStudentContext';
import { appStorage } from '../src/storage/appStorage';
import { SELECTED_STUDENT_KEY } from '../src/features/student/selectedStudentStorage';
import theme from '../src/theme/theme';
import { adelaide, gustavo } from '../test/fixtures';

beforeEach(async () => {
  await appStorage.clear();
  // Gustavo com Rafael lembrado: sem isso a seleção abre (005 FR-007).
  await appStorage.setItem(
    SELECTED_STUDENT_KEY,
    '{"responsavelId":1,"rm":12567}',
  );
});

async function renderHeader(
  responsavel: ResponsavelPublico,
  onSignOut = jest.fn(),
  onTrocarPerfil = jest.fn(),
) {
  await render(
    <ThemeProvider theme={theme}>
      <SelectedStudentProvider responsavel={responsavel}>
        <Header
          responsavel={responsavel}
          onSignOut={onSignOut}
          onTrocarPerfil={onTrocarPerfil}
        />
      </SelectedStudentProvider>
    </ThemeProvider>,
  );
  return { onSignOut, onTrocarPerfil };
}

describe('Header (FR-001, FR-002)', () => {
  it('Gustavo: saudação e Rafael em maiúsculas', async () => {
    await renderHeader(gustavo);
    expect(screen.getByTestId('header-greeting')).toHaveTextContent(
      'Olá, GUSTAVO',
    );
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
    expect(screen.getByTestId('header-student-info')).toHaveTextContent(
      '7EF - RM 12567 - Matutino',
    );
  });

  it('Adelaide: Bianca', async () => {
    await renderHeader(adelaide);
    expect(screen.getByTestId('header-greeting')).toHaveTextContent(
      'Olá, ADELAIDE',
    );
    expect(await screen.findByTestId('header-student-name')).toHaveTextContent(
      'BIANCA',
    );
    expect(screen.getByTestId('header-student-info')).toHaveTextContent(
      '1EF - RM 13752 - Tarde',
    );
  });

  it('sem alunos: linha do aluno omitida', async () => {
    await renderHeader({ ...adelaide, alunos: [] });
    expect(await screen.findByTestId('header-greeting')).toBeTruthy();
    expect(screen.queryByTestId('header-student-name')).toBeNull();
    expect(screen.queryByTestId('header-student-info')).toBeNull();
  });

  it('nome longo: saudação em uma linha', async () => {
    await renderHeader({ ...gustavo, primeiroNome: 'Maximiliano Bartolomeu' });
    const greeting = screen.getByTestId('header-greeting');
    expect(greeting).toHaveTextContent('Olá, MAXIMILIANO BARTOLOMEU');
    expect(greeting.props.numberOfLines).toBe(1);
  });
});

describe('TROCAR PERFIL (FR-003, FR-009, SC-002)', () => {
  it('aparece para Gustavo e abre a seleção ao tocar (005)', async () => {
    const { onTrocarPerfil } = await renderHeader(gustavo);
    await screen.findByTestId('header-student-name');
    await fireEvent.press(screen.getByTestId('header-switch-profile'));
    expect(onTrocarPerfil).toHaveBeenCalledTimes(1);
  });

  it('não aparece para Adelaide', async () => {
    await renderHeader(adelaide);
    await screen.findByTestId('header-student-name');
    expect(screen.queryByTestId('header-switch-profile')).toBeNull();
  });
});

describe('SAIR (FR-004)', () => {
  it('aparece para os dois e chama onSignOut', async () => {
    const { onSignOut } = await renderHeader(adelaide);
    await fireEvent.press(screen.getByTestId('header-sign-out'));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
