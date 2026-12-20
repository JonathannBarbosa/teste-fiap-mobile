import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { render, screen } from '@testing-library/react-native';
import SubjectRow from '../src/features/boletim/SubjectRow';
import theme from '../src/theme/theme';

async function renderRow(
  disciplina: { nome: string; nota: number | null; faltas: number | null },
  aberta: boolean,
) {
  await render(
    <ThemeProvider theme={theme}>
      <SubjectRow
        trimestre={1}
        indice={0}
        disciplina={disciplina}
        aberta={aberta}
        onToggle={jest.fn()}
      />
    </ThemeProvider>,
  );
}

describe('SubjectRow (FR-005 a FR-007)', () => {
  it('fechada mostra só o nome em maiúsculas', async () => {
    await renderRow({ nome: 'Língua Portuguesa', nota: 9.5, faltas: 0 }, false);
    expect(screen.getByTestId('boletim-subject-1-0')).toHaveTextContent(
      'LÍNGUA PORTUGUESA',
    );
    expect(screen.getByTestId('boletim-subject-1-0')).toBeCollapsed();
    expect(screen.queryByTestId('boletim-grade-1-0')).toBeNull();
  });

  it('aberta mostra Nota 9,5 e Faltas 0', async () => {
    await renderRow({ nome: 'Língua Portuguesa', nota: 9.5, faltas: 0 }, true);
    expect(screen.getByTestId('boletim-subject-1-0')).toBeExpanded();
    expect(screen.getByTestId('boletim-grade-1-0')).toHaveTextContent(
      'Nota:9,5',
    );
    expect(screen.getByTestId('boletim-absences-1-0')).toHaveTextContent(
      'Faltas: 0',
    );
  });

  it('sem nota e faltas mostra "-"', async () => {
    await renderRow({ nome: 'Arte', nota: null, faltas: null }, true);
    expect(screen.getByTestId('boletim-grade-1-0')).toHaveTextContent('Nota:-');
    expect(screen.getByTestId('boletim-absences-1-0')).toHaveTextContent(
      'Faltas: -',
    );
  });
});
