import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { render, screen } from '@testing-library/react-native';
import LessonList from '../src/features/agenda/LessonList';
import { aulasDoDia, resumoDoDia } from '../src/features/agenda/dates';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

describe('LessonList (FR-002, FR-003, FR-009)', () => {
  it('mostra as aulas de Rafael em 17/03 na ordem dos dados', async () => {
    const aulas = aulasDoDia(rafael.agenda, '2025-03-17');
    await render(
      <ThemeProvider theme={theme}>
        <LessonList aulas={aulas} />
      </ThemeProvider>,
    );
    aulas.forEach((aula, i) => {
      const item = screen.getByTestId(`agenda-lesson-${i}`);
      expect(item).toHaveTextContent(aula.horario, { exact: false });
      expect(item).toHaveTextContent(aula.disciplina, { exact: false });
    });
    expect(screen.getByTestId('agenda-lesson-0')).toHaveTextContent(
      '07:15 - 08:00Matemática I',
    );
    expect(screen.queryByTestId(`agenda-lesson-${aulas.length}`)).toBeNull();
  });

  it('a lista não tem rolagem própria: rola com a tela (FR-009 da 003)', async () => {
    await render(
      <ThemeProvider theme={theme}>
        <LessonList aulas={aulasDoDia(rafael.agenda, '2025-03-17')} />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('agenda-lessons').type).toBe('View');
  });

  it('resumo do dia e cada aula numa leitura só (009 FR-016)', async () => {
    const aulas = aulasDoDia(rafael.agenda, '2025-03-17');
    await render(
      <ThemeProvider theme={theme}>
        <LessonList aulas={aulas} />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('agenda-summary')).toHaveAccessibleName(
      resumoDoDia(aulas),
    );
    expect(screen.getByTestId('agenda-lesson-0')).toHaveAccessibleName(
      '07:15 às 08:00, Matemática I',
    );
  });
});
