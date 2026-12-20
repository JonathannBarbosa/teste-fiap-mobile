import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import type { ResponsavelPublico } from '../data/responsaveis';
import {
  clearSession,
  restoreSession,
  saveSession,
} from '../session/sessionStorage';
import { clearSelectedStudent } from '../../student/selectedStudentStorage';
import {
  modoDados,
  observarSaidaFirebase,
  recarregarFirebase,
  restaurarFirebase,
  sairFirebase,
} from '../data/dataSource';

export type AuthState =
  | { status: 'restoring' }
  | { status: 'signedOut' }
  // Firebase: erro de rede ao ler a sessão salva; tela com "TENTAR NOVAMENTE" (009 FR-007).
  | { status: 'restoreError' }
  | { status: 'signedIn'; responsavel: ResponsavelPublico };

export type AuthAction =
  | { type: 'RESTORED'; responsavel: ResponsavelPublico | null }
  | { type: 'RESTORE_FAILED' }
  | { type: 'RETRY_RESTORE' }
  | { type: 'SIGNED_IN'; responsavel: ResponsavelPublico }
  | { type: 'SIGNED_OUT' };

export const initialAuthState: AuthState = { status: 'restoring' };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORED':
      return action.responsavel
        ? { status: 'signedIn', responsavel: action.responsavel }
        : { status: 'signedOut' };
    case 'RESTORE_FAILED':
      return { status: 'restoreError' };
    case 'RETRY_RESTORE':
      return { status: 'restoring' };
    case 'SIGNED_IN':
      return { status: 'signedIn', responsavel: action.responsavel };
    case 'SIGNED_OUT':
      return { status: 'signedOut' };
    default:
      return state;
  }
}

type AuthContextValue = {
  state: AuthState;
  signIn: (responsavel: ResponsavelPublico) => Promise<void>;
  signOut: () => Promise<void>;
  /** Relê o responsável no Firestore; rejeita se falhar e mantém o estado (009 FR-004). */
  refresh: () => Promise<void>;
  /** Refaz a restauração após erro de rede (009 FR-007). */
  retryRestore: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let active = true;
    // Firebase guarda a própria sessão; o JSON usa a sessão local da 001 (008 FR-005).
    const firebase = modoDados() === 'firebase';
    (firebase ? restaurarFirebase() : restoreSession()).then(
      responsavel => {
        if (active) {
          dispatch({ type: 'RESTORED', responsavel });
        }
      },
      () => {
        if (active) {
          // Só o Firebase tem rede para tentar de novo; no JSON, sem sessão (009 FR-007).
          dispatch(
            firebase
              ? { type: 'RESTORE_FAILED' }
              : { type: 'RESTORED', responsavel: null },
          );
        }
      },
    );
    return () => {
      active = false;
    };
  }, [tentativa]);

  const statusRef = useRef(state.status);
  statusRef.current = state.status;

  // Sessão revogada no Firebase: volta ao login e apaga o que ficou do responsável (009 FR-019).
  useEffect(() => {
    if (modoDados() !== 'firebase') {
      return;
    }
    return observarSaidaFirebase(() => {
      if (statusRef.current !== 'signedIn') {
        return;
      }
      Promise.all([sairFirebase(), clearSelectedStudent()])
        .catch(() => undefined)
        .then(() => dispatch({ type: 'SIGNED_OUT' }));
    });
  }, []);

  const retryRestore = useCallback(() => {
    dispatch({ type: 'RETRY_RESTORE' });
    setTentativa(t => t + 1);
  }, []);

  const refresh = useCallback(async () => {
    const responsavel = await recarregarFirebase();
    dispatch({ type: 'SIGNED_IN', responsavel });
  }, []);

  const signIn = useCallback(async (responsavel: ResponsavelPublico) => {
    if (modoDados() === 'json') {
      await saveSession(responsavel.id);
    }
    dispatch({ type: 'SIGNED_IN', responsavel });
  }, []);

  const signOut = useCallback(async () => {
    // Ao sair, apaga a sessão e o aluno lembrado (FR-012).
    await Promise.all([
      modoDados() === 'firebase' ? sairFirebase() : clearSession(),
      clearSelectedStudent(),
    ]);
    dispatch({ type: 'SIGNED_OUT' });
  }, []);

  const value = useMemo(
    () => ({ state, signIn, signOut, refresh, retryRestore }),
    [state, signIn, signOut, refresh, retryRestore],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa estar dentro de AuthProvider');
  }
  return context;
}
