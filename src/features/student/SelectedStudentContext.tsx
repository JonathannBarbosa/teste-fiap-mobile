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
  // aluno null: responsável sem alunos; o cabeçalho omite a linha do aluno.
  | { status: 'ready'; aluno: AlunoPublico | null };

export type SelectedStudentAction =
  | { type: 'RESTORED'; aluno: AlunoPublico | null }
  | { type: 'SELECTED'; aluno: AlunoPublico };

export function selectedStudentReducer(
  state: SelectedStudentState,
  action: SelectedStudentAction,
): SelectedStudentState {
  switch (action.type) {
    case 'RESTORED':
    case 'SELECTED':
      return { status: 'ready', aluno: action.aluno };
    default:
      return state;
  }
}

/**
 * 1 aluno: ele (FR-008). Mais de um: o primeiro, provisório até a feature 005 trazer a tela de
 * seleção (FR-009, specs/002-cabecalho-rodape/research.md R11). Nenhum: null.
 */
export function selecaoInicial(alunos: AlunoPublico[]): AlunoPublico | null {
  return alunos[0] ?? null;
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
      const aluno = lembrado ?? selecaoInicial(responsavel.alunos);
      if (!lembrado && aluno) {
        await saveSelectedStudent(responsavel.id, aluno.rm).catch(() => {});
      }
      if (active) {
        dispatch({ type: 'RESTORED', aluno });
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
