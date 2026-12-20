import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import TrimesterCard from '../src/features/boletim/TrimesterCard';
import theme from '../src/theme/theme';
import { rafael } from '../test/fixtures';

const t1 = rafael.boletim[0].trimestres[0];

async function renderCard(
  abertos: string[],
  onToggle = jest.fn(),
  onSetAbertos = jest.fn(),
) {
  await render(
    <ThemeProvider theme={theme}>
      <TrimesterCard
        trimestre={t1}
        abertos={abertos}
        onToggle={onToggle}
        onSetAbertos={onSetAbertos}
      />
    </ThemeProvider>,
  );
  return onToggle;
}

describe('TrimesterCard (FR-003, FR-004)', () => {
  it('fechado mostra "1º TRIMESTRE" sem disciplinas', async () => {
    await renderCard([]);
    const card = screen.getByTestId('boletim-trimester-1');
    expect(card).toHaveTextContent('1\u00BA TRIMESTRE');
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

  it('VER TODAS abre todas as disciplinas do trimestre e mantém as outras chaves (009 FR-014)', async () => {
    const onSetAbertos = jest.fn();
    await renderCard(['t1', 't2', 't2:0'], jest.fn(), onSetAbertos);
    const botao = screen.getByTestId('boletim-all-1');
    expect(botao).toHaveTextContent('VER TODAS');
    await fireEvent.press(botao);
    expect(onSetAbertos).toHaveBeenCalledWith([
      't1',
      't2',
      't2:0',
      ...t1.disciplinas.map((_, i) => `t1:${i}`),
    ]);
  });

  it('com todas abertas vira FECHAR TODAS e fecha só as deste trimestre', async () => {
    const onSetAbertos = jest.fn();
    const todas = t1.disciplinas.map((_, i) => `t1:${i}`);
    await renderCard(['t1', ...todas, 't2'], jest.fn(), onSetAbertos);
    const botao = screen.getByTestId('boletim-all-1');
    expect(botao).toHaveTextContent('FECHAR TODAS');
    await fireEvent.press(botao);
    expect(onSetAbertos).toHaveBeenCalledWith(['t1', 't2']);
  });

  it('fechado não mostra VER TODAS', async () => {
    await renderCard([]);
    expect(screen.queryByTestId('boletim-all-1')).toBeNull();
  });

  it('fechar o trimestre recolhe as disciplinas dele e mantém as dos outros (009 FR-015)', async () => {
    const onToggle = jest.fn();
    const onSetAbertos = jest.fn();
    await renderCard(
      ['t1', 't1:0', 't1:2', 't2', 't2:1'],
      onToggle,
      onSetAbertos,
    );
    await fireEvent.press(screen.getByTestId('boletim-trimester-1'));
    expect(onSetAbertos).toHaveBeenCalledWith(['t2', 't2:1']);
    expect(onToggle).not.toHaveBeenCalled();
  });
});

describe('ordenar as disciplinas (009 FR-020)', () => {
  async function renderOrdenado(ordem?: 'maiorNota', onOrdenar = jest.fn()) {
    await render(
      <ThemeProvider theme={theme}>
        <TrimesterCard
          trimestre={t1}
          abertos={['t1']}
          onToggle={jest.fn()}
          onSetAbertos={jest.fn()}
          ordem={ordem}
          onOrdenar={onOrdenar}
        />
      </ThemeProvider>,
    );
    return onOrdenar;
  }

  it('a barra mostra VER TODAS e ORDENAR com o trimestre aberto', async () => {
    await renderOrdenado();
    const barra = screen.getByTestId('boletim-toolbar-1');
    expect(barra).toHaveTextContent('VER TODAS', { exact: false });
    expect(barra).toHaveTextContent('ORDENAR', { exact: false });
  });

  it('escolher no menu chama onOrdenar; a ordem atual vem marcada', async () => {
    const onOrdenar = await renderOrdenado('maiorNota');
    const menu = screen.getByTestId('boletim-sort-1');
    const marcadas = menu.props.actions.filter(
      (a: { state: string }) => a.state === 'on',
    );
    expect(marcadas.map((a: { id: string }) => a.id)).toEqual(['maiorNota']);
    menu.props.onPressAction({ nativeEvent: { event: 'nome' } });
    expect(onOrdenar).toHaveBeenCalledWith('nome');
    menu.props.onPressAction({ nativeEvent: { event: 'desconhecida' } });
    expect(onOrdenar).toHaveBeenCalledTimes(1);
  });

  it('maior nota: a primeira linha é a disciplina de maior nota', async () => {
    await renderOrdenado('maiorNota');
    const maior = t1.disciplinas.reduce(
      (m, d, i) =>
        d.nota !== null && (m < 0 || d.nota > (t1.disciplinas[m].nota ?? -1))
          ? i
          : m,
      -1,
    );
    const linhas = screen.getAllByTestId(/^boletim-subject-1-\d+$/);
    expect(linhas[0].props.testID).toBe(`boletim-subject-1-${maior}`);
    expect(screen.getByTestId('boletim-toolbar-1')).toHaveTextContent(
      'MAIOR NOTA',
      { exact: false },
    );
  });

  it('ao fechar, a lista encolhe e só sai depois da animação (009 FR-031)', async () => {
    jest.useFakeTimers();
    try {
      const props = {
        trimestre: t1,
        onToggle: jest.fn(),
        onSetAbertos: jest.fn(),
      };
      const card = (abertos: string[]) => (
        <ThemeProvider theme={theme}>
          <TrimesterCard abertos={abertos} {...props} />
        </ThemeProvider>
      );
      const view = await render(card(['t1']));
      expect(screen.getByTestId('boletim-subject-1-0')).toBeTruthy();
      await view.rerender(card([]));
      expect(screen.getByTestId('boletim-trimester-1-lista')).toBeTruthy();
      await act(async () => {
        jest.advanceTimersByTime(300);
      });
      expect(screen.queryByTestId('boletim-trimester-1-lista')).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });
});
