import React, { useState } from 'react';
import { BackHandler } from 'react-native';
import { ThemeProvider } from '@shopify/restyle';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import DaySelector from '../src/features/agenda/DaySelector';
import { formatDia } from '../src/features/agenda/dates';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

const dias = rafael.agenda.map(d => d.dia);

// O aberto fica com quem usa o seletor (009 FR-010).
function Seletor({ onChange }: { onChange: (dia: string) => void }) {
  const [aberto, setAberto] = useState(false);
  return (
    <DaySelector
      dias={dias}
      dia="2025-03-16"
      onChange={onChange}
      aberto={aberto}
      onAbertoChange={setAberto}
    />
  );
}

async function renderSelector(onChange = jest.fn()) {
  await render(
    <ThemeProvider theme={theme}>
      <Seletor onChange={onChange} />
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

  it('voltar do Android com a lista aberta só fecha a lista (009 FR-010)', async () => {
    type Handler = Parameters<typeof BackHandler.addEventListener>[1];
    const handlers: Handler[] = [];
    const spy = jest
      .spyOn(BackHandler, 'addEventListener')
      .mockImplementation((_e, h) => {
        handlers.push(h);
        return { remove: () => handlers.splice(handlers.indexOf(h), 1) };
      });
    await renderSelector();
    await fireEvent.press(screen.getByTestId('agenda-day-selector'));
    expect(handlers).toHaveLength(1);
    let tratado = false;
    await act(async () => {
      tratado = handlers[0]({} as Parameters<Handler>[0]) === true;
    });
    expect(tratado).toBe(true);
    expect(screen.queryByTestId('agenda-day-list')).toBeNull();
    expect(handlers).toHaveLength(0);
    spy.mockRestore();
  });
});

describe('seletor de dia como lista de escolha (009 FR-023)', () => {
  it('o seletor é combobox e os dias são opções', async () => {
    await renderSelector();
    const selector = screen.getByTestId('agenda-day-selector');
    expect(selector.props.accessibilityRole).toBe('combobox');
    await fireEvent.press(selector);
    expect(
      screen.getByTestId('agenda-day-2025-03-16').props.accessibilityRole,
    ).toBe('menuitem');
    expect(screen.getByTestId('agenda-day-2025-03-16')).toBeSelected();
  });
});
