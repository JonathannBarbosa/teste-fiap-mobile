import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { render, screen } from '@testing-library/react-native';
import EmptyDay from '../src/features/agenda/EmptyDay';
import theme from '../src/theme/theme';

describe('EmptyDay (FR-007)', () => {
  it('mostra o texto exato do Figma e a ilustração não é lida', async () => {
    await render(
      <ThemeProvider theme={theme}>
        <EmptyDay />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('agenda-empty')).toHaveTextContent(
      'Sem aulas neste dia',
    );
    expect(screen.getByText('Sem aulas neste dia')).toBeTruthy();
    expect(screen.queryByRole('image')).toBeNull();
  });
});
