import React, { useState } from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import TrimesterCard from '../src/features/boletim/TrimesterCard';
import { RevelarContext } from '../src/features/shell/revelar';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

const trimestre = rafael.boletim[0].trimestres[2];

function Cartao({ inicial }: { inicial: string[] }) {
  const [abertos, setAbertos] = useState(inicial);
  return (
    <TrimesterCard
      trimestre={trimestre}
      abertos={abertos}
      onToggle={c =>
        setAbertos(a => (a.includes(c) ? a.filter(x => x !== c) : [...a, c]))
      }
      onSetAbertos={setAbertos}
    />
  );
}

async function renderCartao(revelar: jest.Mock, inicial: string[] = []) {
  await render(
    <ThemeProvider theme={theme}>
      <RevelarContext.Provider value={revelar}>
        <Cartao inicial={inicial} />
      </RevelarContext.Provider>
    </ThemeProvider>,
  );
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

describe('TrimesterCard revela as disciplinas ao abrir (009 FR-012)', () => {
  it('abrir pede à casca para mostrar o cartão depois da animação', async () => {
    const revelar = jest.fn();
    await renderCartao(revelar);
    await fireEvent.press(
      screen.getByTestId(`boletim-trimester-${trimestre.trimestre}`),
    );
    expect(revelar).not.toHaveBeenCalled();
    await act(async () => jest.advanceTimersByTime(300));
    expect(revelar).toHaveBeenCalledTimes(1);
  });

  it('fechar ou já começar aberto não rola', async () => {
    const revelar = jest.fn();
    await renderCartao(revelar, [`t${trimestre.trimestre}`]);
    await act(async () => jest.advanceTimersByTime(300));
    await fireEvent.press(
      screen.getByTestId(`boletim-trimester-${trimestre.trimestre}`),
    );
    await act(async () => jest.advanceTimersByTime(300));
    expect(revelar).not.toHaveBeenCalled();
  });
});
