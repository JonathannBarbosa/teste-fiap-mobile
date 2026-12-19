import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type {
  AlunoPublico,
  ResponsavelPublico,
} from '../auth/data/responsaveis';
import {
  restoreSelectedStudent,
  saveSelectedStudent,
} from './selectedStudentStorage';

export type SelectedStudentState =
  | { status: 'loading' }
  // Mais de um aluno e nenhum lembrado: a seleção abre após o login (005 FR-007).
  | { status: 'escolhendo' }
  // aluno null: responsável sem alunos; o cabeçalho omite a linha do aluno.
  | { status: 'ready'; aluno: AlunoPublico | null };

export type SelectedStudentAction =
  | { type: 'RESTORED'; state: SelectedStudentState }
  | { type: 'SELECTED'; aluno: AlunoPublico };

export function selectedStudentReducer(
  state: SelectedStudentState,
  action: SelectedStudentAction,
): SelectedStudentState {
  switch (action.type) {
    case 'RESTORED':
      return action.state;
    case 'SELECTED':
      return { status: 'ready', aluno: action.aluno };
    default:
      return state;
  }
}

/**
 * Estado após a carga (specs/005-selecionar-aluno/research.md R4): lembrado ou único aluno →
 * ready; mais de um sem lembrado → escolhendo; nenhum → ready com null.
 */
export function estadoInicial(
  alunos: AlunoPublico[],
  lembrado: AlunoPublico | null,
): SelectedStudentState {
  if (lembrado) {
    return { status: 'ready', aluno: lembrado };
  }
  if (alunos.length > 1) {
    return { status: 'escolhendo' };
  }
  return { status: 'ready', aluno: alunos[0] ?? null };
}

type SelectedStudentContextValue = {
  state: SelectedStudentState;
  select: (aluno: AlunoPublico) => Promise<void>;
};

const SelectedStudentContext =
  createContext<SelectedStudentContextValue | null>(null);

export function SelectedStudentProvider({
  responsavel,
  children,
}: {
  responsavel: ResponsavelPublico;
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(selectedStudentReducer, {
    status: 'loading',
  });

  useEffect(() => {
    let active = true;
    (async () => {
      const lembrado = await restoreSelectedStudent(responsavel);
      const inicial = estadoInicial(responsavel.alunos, lembrado);
      if (!lembrado && inicial.status === 'ready' && inicial.aluno) {
        await saveSelectedStudent(responsavel.id, inicial.aluno.rm).catch(
          () => {},
        );
      }
      if (active) {
        dispatch({ type: 'RESTORED', state: inicial });
      }
    })();
    return () => {
      active = false;
    };
  }, [responsavel]);

  const select = useCallback(
    async (aluno: AlunoPublico) => {
      await saveSelectedStudent(responsavel.id, aluno.rm);
      dispatch({ type: 'SELECTED', aluno });
    },
    [responsavel.id],
  );

  const value = useMemo(() => ({ state, select }), [state, select]);

  return (
    <SelectedStudentContext.Provider value={value}>
      {children}
    </SelectedStudentContext.Provider>
  );
}

export function useSelectedStudent(): SelectedStudentContextValue {
  const context = useContext(SelectedStudentContext);
  if (!context) {
    throw new Error(
      'useSelectedStudent precisa estar dentro de SelectedStudentProvider',
    );
  }
  return context;
}
