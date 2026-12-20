import React, { useState } from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import LoginTypeTabs from '../src/features/auth/screens/LoginTypeTabs';
import type { TipoLogin } from '../src/features/auth/data/dataSource';
import theme from '../src/theme/theme';

// Abas CPF / E-MAIL com traço animado (009 FR-025).
function Abas({
  onChange,
  disabled,
}: {
  onChange: jest.Mock;
  disabled?: boolean;
}) {
  const [tipo, setTipo] = useState<TipoLogin>('cpf');
  return (
    <LoginTypeTabs
      tipo={tipo}
      disabled={disabled}
      onChange={t => {
        onChange(t);
        setTipo(t);
      }}
    />
  );
}

async function renderAbas(onChange = jest.fn(), disabled = false) {
  await render(
    <ThemeProvider theme={theme}>
      <Abas onChange={onChange} disabled={disabled} />
    </ThemeProvider>,
  );
  return onChange;
}

describe('LoginTypeTabs', () => {
  it('mostra CPF e E-MAIL como abas, com CPF selecionada e o traço', async () => {
    await renderAbas();
    const cpf = screen.getByTestId('login-tipo-cpf');
    const email = screen.getByTestId('login-tipo-email');
    expect(cpf.props.accessibilityRole).toBe('tab');
    expect(cpf.props.accessibilityState).toMatchObject({ selected: true });
    expect(email.props.accessibilityState).toMatchObject({ selected: false });
    expect(screen.getByText('CPF')).toBeTruthy();
    expect(screen.getByText('E-MAIL')).toBeTruthy();
    expect(screen.getByTestId('login-tipo-traco')).toBeTruthy();
  });

  it('tocar em E-MAIL avisa a escolha e muda a aba selecionada', async () => {
    const onChange = await renderAbas();
    await fireEvent.press(screen.getByTestId('login-tipo-email'));
    expect(onChange).toHaveBeenCalledWith('email');
    expect(
      screen.getByTestId('login-tipo-email').props.accessibilityState,
    ).toMatchObject({ selected: true });
    expect(
      screen.getByTestId('login-tipo-cpf').props.accessibilityState,
    ).toMatchObject({ selected: false });
  });

  it('desativadas durante o login', async () => {
    const onChange = await renderAbas(jest.fn(), true);
    await fireEvent.press(screen.getByTestId('login-tipo-email'));
    expect(onChange).not.toHaveBeenCalled();
  });
});
