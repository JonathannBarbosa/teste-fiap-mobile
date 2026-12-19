import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import TrimesterCard from '../src/features/boletim/TrimesterCard';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

const t1 = rafael.boletim[0].trimestres[0];

async function renderCard(abertos: string[], onToggle = jest.fn()) {
  await render(
    <ThemeProvider theme={theme}>
      <TrimesterCard trimestre={t1} abertos={abertos} onToggle={onToggle} />
    </ThemeProvider>,
  );
  return onToggle;
}

describe('TrimesterCard (FR-003, FR-004)', () => {
  it('fechado mostra "1° TRIMESTRE" sem disciplinas', async () => {
    await renderCard([]);
    const card = screen.getByTestId('boletim-trimester-1');
    expect(card).toHaveTextContent('1\u00B0 TRIMESTRE');
    expect(card).toBeCollapsed();
    expect(screen.queryByTestId('boletim-subject-1-0')).toBeNull();
  });

  it('tocar chama onToggle("t1")', async () => {
    const onToggle = await renderCard([]);
    await fireEvent.press(screen.getByTestId('boletim-trimester-1'));
    expect(onToggle).toHaveBeenCalledWith('t1');
  });

  it('aberto lista as disciplinas em maiúsculas, na ordem dos dados', async () => {
    await renderCard(['t1']);
    expect(screen.getByTestId('boletim-trimester-1')).toBeExpanded();
    t1.disciplinas.forEach((d, i) => {
      expect(screen.getByTestId(`boletim-subject-1-${i}`)).toHaveTextContent(
        d.nome.toUpperCase(),
      );
    });
    expect(screen.getByTestId('boletim-subject-1-0')).toHaveTextContent(
      'LÍNGUA PORTUGUESA',
    );
  });

  it('tocar uma disciplina chama onToggle("t1:0")', async () => {
    const onToggle = await renderCard(['t1']);
    await fireEvent.press(screen.getByTestId('boletim-subject-1-0'));
    expect(onToggle).toHaveBeenCalledWith('t1:0');
  });
});
