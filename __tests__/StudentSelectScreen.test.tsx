import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import { fireEvent, render, screen } from '@testing-library/react-native';
import StudentSelectScreen from '../src/features/student/StudentSelectScreen';
import theme from '../src/theme/theme';
import { joana, rafael } from '../test/fixtures';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

async function renderTela(
  props: Partial<React.ComponentProps<typeof StudentSelectScreen>>,
) {
  const onEscolher = jest.fn();
  const onFechar = jest.fn();
  const view = await render(
    <ThemeProvider theme={theme}>
      <StudentSelectScreen
        modo="trocar"
        alunos={[rafael, joana]}
        selecionadoRm={rafael.rm}
        onEscolher={onEscolher}
        onFechar={onFechar}
        {...props}
      />
    </ThemeProvider>,
  );
  return { ...view, onEscolher, onFechar };
}

describe('StudentSelectScreen (005)', () => {
  it('título e um cartão por aluno (FR-001, FR-002, SC-001)', async () => {
    await renderTela({});
    expect(screen.getByTestId('student-select-title')).toHaveTextContent(
      'Escolha o perfil\nque você quer visualizar',
    );
    expect(screen.getByTestId('student-card-12567')).toHaveTextContent(
      'RAFAEL DA SILVA7EF - RM 12567 - Matutino',
    );
    expect(screen.getByTestId('student-card-12568')).toHaveTextContent(
      'JOANA DA SILVA2EM - RM 12568 - Matutino',
    );
  });

  it('destaca só o selecionado (FR-003)', async () => {
    await renderTela({});
    expect(screen.getByTestId('student-card-12567')).toBeSelected();
    expect(screen.getByTestId('student-card-12568')).not.toBeSelected();
  });

  it('toque no cartão escolhe o aluno (FR-004)', async () => {
    const { onEscolher } = await renderTela({});
    await fireEvent.press(screen.getByTestId('student-card-12568'));
    expect(onEscolher).toHaveBeenCalledWith(joana);
  });

  it('modo trocar mostra FECHAR e fecha (FR-001, FR-006)', async () => {
    const { onFechar } = await renderTela({});
    await fireEvent.press(screen.getByTestId('student-select-close'));
    expect(onFechar).toHaveBeenCalled();
  });

  it('modo apos-login sem FECHAR e sem destaque (FR-012)', async () => {
    await renderTela({ modo: 'apos-login', selecionadoRm: null });
    expect(screen.queryByTestId('student-select-close')).toBeNull();
    expect(screen.getByTestId('student-card-12567')).not.toBeSelected();
    expect(screen.getByTestId('student-card-12568')).not.toBeSelected();
  });
});
