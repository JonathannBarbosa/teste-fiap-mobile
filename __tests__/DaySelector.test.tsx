import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import DaySelector from '../src/features/agenda/DaySelector';
import { formatDia } from '../src/features/agenda/dates';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

const dias = rafael.agenda.map(d => d.dia);

async function renderSelector(onChange = jest.fn()) {
  await render(
    <ThemeProvider theme={theme}>
      <DaySelector dias={dias} dia="2025-03-16" onChange={onChange} />
    </ThemeProvider>,
  );
  return onChange;
}

describe('DaySelector (FR-004, FR-005, FR-006)', () => {
  it('mostra o dia escolhido formatado, fechado', async () => {
    await renderSelector();
    const selector = screen.getByTestId('agenda-day-selector');
    expect(selector).toHaveTextContent('16 de março, domingo');
    expect(selector).toBeCollapsed();
    expect(screen.queryByTestId('agenda-day-list')).toBeNull();
  });

  it('tocar abre a lista com os 7 dias formatados', async () => {
    await renderSelector();
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    expect(screen.getByTestId('agenda-day-selector')).toBeExpanded();
    for (const d of dias) {
      expect(screen.getByTestId(`agenda-day-${d}`)).toHaveTextContent(
        formatDia(d),
      );
    }
    expect(screen.getByTestId('agenda-day-2025-03-16')).toBeSelected();
  });

  it('escolher 18/03 chama onChange e fecha', async () => {
    const onChange = await renderSelector();
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-2025-03-18'));
    expect(onChange).toHaveBeenCalledWith('2025-03-18');
    expect(screen.queryByTestId('agenda-day-list')).toBeNull();
  });

  it('tocar o seletor aberto fecha sem trocar o dia', async () => {
    const onChange = await renderSelector();
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    expect(screen.queryByTestId('agenda-day-list')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });
});
