import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import TabBar from '../src/features/shell/TabBar';
import theme from '../src/theme/theme';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

async function renderTabBar(
  aba: 'agenda' | 'boletim',
  onChange = jest.fn(),
  onReselect = jest.fn(),
) {
  await render(
    <ThemeProvider theme={theme}>
      <TabBar aba={aba} onChange={onChange} onReselect={onReselect} />
    </ThemeProvider>,
  );
  return onChange;
}

describe('TabBar (FR-005, FR-006)', () => {
  it('AGENDA começa selecionada', async () => {
    await renderTabBar('agenda');
    expect(screen.getByTestId('tab-agenda')).toBeSelected();
    expect(screen.getByTestId('tab-boletim')).not.toBeSelected();
    expect(screen.getByText('AGENDA')).toBeTruthy();
    expect(screen.getByText('BOLETIM')).toBeTruthy();
  });

  it('tocar BOLETIM chama onChange("boletim")', async () => {
    const onChange = await renderTabBar('agenda');
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(onChange).toHaveBeenCalledWith('boletim');
  });

  it('tocar a aba ativa não chama onChange', async () => {
    const onChange = await renderTabBar('boletim');
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('tocar a aba ativa chama onReselect para voltar ao topo (009 FR-009)', async () => {
    const onReselect = jest.fn();
    const onChange = await renderTabBar('boletim', jest.fn(), onReselect);
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(onReselect).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByTestId('tab-agenda'));
    expect(onReselect).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('agenda');
  });
});
