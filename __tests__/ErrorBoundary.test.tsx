import React from 'react';
import { Text } from 'react-native';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import ErrorBoundary from '../src/components/ErrorBoundary';
import theme from '../src/theme/theme';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

let quebrar = true;
function Instavel() {
  if (quebrar) {
    throw new Error('falha');
  }
  return <Text testID="ok">ok</Text>;
}

describe('ErrorBoundary (009 FR-006)', () => {
  it('mostra a tela de erro e remonta ao tentar de novo', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    await render(
      <ThemeProvider theme={theme}>
        <ErrorBoundary>
          <Instavel />
        </ErrorBoundary>
      </ThemeProvider>,
    );
    expect(screen.getByTestId('data-error')).toHaveTextContent(
      'Não foi possível carregar os dados.',
    );
    quebrar = false;
    await fireEvent.press(screen.getByTestId('data-error-retry'));
    expect(screen.getByTestId('ok')).toBeTruthy();
  });
});
