import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ResponsavelPublico } from '../src/features/auth/data/responsaveis';
import Header from '../src/features/shell/Header';
import { SelectedStudentProvider } from '../src/features/student/SelectedStudentContext';
import { appStorage } from '../src/storage/appStorage';
import theme from '../src/theme/theme';
import { adelaide, gustavo } from '../test/fixtures';

beforeEach(() => appStorage.clear());

async function renderHeader(
  responsavel: ResponsavelPublico,
  onSignOut = jest.fn(),
) {
  await render(
    <ThemeProvider theme={theme}>
      <SelectedStudentProvider responsavel={responsavel}>
        <Header responsavel={responsavel} onSignOut={onSignOut} />
      </SelectedStudentProvider>
    </ThemeProvider>,
  );
  return onSignOut;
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
  it('aparece para Gustavo e não muda nada ao tocar', async () => {
    await renderHeader(gustavo);
    await screen.findByTestId('header-student-name');
    await fireEvent.press(screen.getByTestId('header-switch-profile'));
    expect(screen.getByTestId('header-student-name')).toHaveTextContent(
      'RAFAEL',
    );
  });

  it('não aparece para Adelaide', async () => {
    await renderHeader(adelaide);
    await screen.findByTestId('header-student-name');
    expect(screen.queryByTestId('header-switch-profile')).toBeNull();
  });
});

describe('SAIR (FR-004)', () => {
  it('aparece para os dois e chama onSignOut', async () => {
    const onSignOut = await renderHeader(adelaide);
    await fireEvent.press(screen.getByTestId('header-sign-out'));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
