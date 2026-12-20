import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import YearSelector from '../src/features/boletim/YearSelector';
import { anosDoAluno } from '../src/features/boletim/format';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

async function renderSelector(onChange = jest.fn()) {
  await render(
    <ThemeProvider theme={theme}>
      <YearSelector anos={anosDoAluno(rafael)} ano="2025" onChange={onChange} />
    </ThemeProvider>,
  );
  return onChange;
}

describe('YearSelector (FR-002, FR-008)', () => {
  it('fechado mostra "7EF - 2025"', async () => {
    await renderSelector();
    const selector = screen.getByTestId('boletim-year-selector');
    expect(selector).toHaveTextContent('7EF - 2025');
    expect(selector).toBeCollapsed();
    expect(screen.queryByTestId('boletim-year-list')).toBeNull();
  });

  it('tocar abre a lista com os anos, do mais recente ao mais antigo', async () => {
    await renderSelector();
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    expect(screen.getByTestId('boletim-year-selector')).toBeExpanded();
    expect(screen.getByTestId('boletim-year-list')).toHaveTextContent(
      '7EF - 20256EF - 2024',
    );
    expect(screen.getByTestId('boletim-year-2025')).toBeSelected();
  });

  it('escolher 2024 chama onChange e fecha', async () => {
    const onChange = await renderSelector();
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    await fireEvent.press(screen.getByTestId('boletim-year-2024'));
    expect(onChange).toHaveBeenCalledWith('2024');
    expect(screen.queryByTestId('boletim-year-list')).toBeNull();
  });

  it('tocar o seletor aberto fecha sem trocar o ano', async () => {
    const onChange = await renderSelector();
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    await fireEvent.press(screen.getByTestId('boletim-year-selector'));
    expect(screen.queryByTestId('boletim-year-list')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('seletor de ano como lista de escolha (009 FR-023)', () => {
  it('o seletor é combobox e os anos são opções, com o atual marcado', async () => {
    await renderSelector();
    const selector = screen.getByTestId('boletim-year-selector');
    expect(selector.props.accessibilityRole).toBe('combobox');
    await fireEvent.press(selector);
    expect(
      screen.getByTestId('boletim-year-2025').props.accessibilityRole,
    ).toBe('menuitem');
    expect(screen.getByTestId('boletim-year-2025')).toBeSelected();
    expect(screen.getByTestId('boletim-year-2024')).not.toBeSelected();
  });

  it('o seletor usa altura mínima, não fixa, para a fonte grande (009 FR-022)', async () => {
    await renderSelector();
    const caixa = screen.getByTestId('boletim-year-selector').children[0];
    const estilo = StyleSheet.flatten(
      typeof caixa === 'string' ? undefined : caixa.props.style,
    ) as { minHeight?: number; height?: number };
    expect(estilo.minHeight).toBe(45);
    expect(estilo.height).toBeUndefined();
  });
});
