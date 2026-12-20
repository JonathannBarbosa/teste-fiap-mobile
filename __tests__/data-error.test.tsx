import React from 'react';
import { render, screen } from '@testing-library/react-native';
import App from '../App';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../src/features/auth/data/responsaveis', () => ({
  ...jest.requireActual('../src/features/auth/data/responsaveis'),
  dadosDisponiveis: () => false,
}));

describe('dados que não carregam (007 FR-006)', () => {
  it('mostra a mensagem no lugar do login', async () => {
    await render(<App />);
    expect(await screen.findByTestId('data-error')).toHaveTextContent(
      'Não foi possível carregar os dados.',
    );
    expect(screen.queryByTestId('login-cpf')).toBeNull();
    // Tentar de novo não muda o arquivo: sem botão (009 FR-008).
    expect(screen.queryByTestId('data-error-retry')).toBeNull();
  });
});
