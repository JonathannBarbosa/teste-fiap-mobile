import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
} from '@firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import {
  FIREBASE_API_KEY,
  FIREBASE_APP_ID,
  FIREBASE_AUTH_DOMAIN,
  FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
} from '@env';
import { appStorage } from '../../../storage/appStorage';
import type { AuthResult } from '../domain/authenticate';
import { apagarCopia, guardarCopia, lerCopia } from './cacheSeguro';
import { carregarRemoto, type ResponsavelPublico } from './responsaveis';

const COLECAO = 'responsaveis';

let auth: Auth | undefined;

function iniciar(): Auth {
  if (auth) {
    return auth;
  }
  const app = getApps().length
    ? getApp()
    : initializeApp({
        apiKey: FIREBASE_API_KEY,
        authDomain: FIREBASE_AUTH_DOMAIN,
        projectId: FIREBASE_PROJECT_ID,
        storageBucket: FIREBASE_STORAGE_BUCKET,
        messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
        appId: FIREBASE_APP_ID,
      });
  try {
    // Sessão do Firebase guardada no AsyncStorage do app (research R2).
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(appStorage),
    });
  } catch {
    auth = getAuth(app);
  }
  return auth;
}

async function lerResponsavel(uid: string): Promise<ResponsavelPublico | null> {
  const snap = await getDoc(doc(getFirestore(getApp()), COLECAO, uid));
  if (!snap.exists()) {
    return null;
  }
  const dados = snap.data();
  const responsavel = carregarRemoto(dados);
  if (responsavel) {
    // Cada leitura válida renova a cópia para abrir sem internet (010 FR-001).
    await guardarCopia(uid, dados);
  }
  return responsavel;
}

const ERROS_DE_CREDENCIAL = new Set([
  'auth/invalid-credential',
  'auth/user-not-found',
  'auth/wrong-password',
  'auth/invalid-email',
  'auth/user-disabled',
]);

function codigo(error: unknown): string {
  return typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code: unknown }).code)
    : '';
}

/** Login por e-mail e senha (FR-001, FR-004, FR-008). */
export async function entrar(
  email: string,
  senha: string,
): Promise<AuthResult> {
  const a = iniciar();
  try {
    const { user } = await signInWithEmailAndPassword(a, email.trim(), senha);
    const responsavel = await lerResponsavel(user.uid);
    if (!responsavel) {
      await signOut(a);
      return { ok: false, reason: 'invalid_credentials' };
    }
    return { ok: true, responsavel };
  } catch (error) {
    const c = codigo(error);
    // Bloqueio temporário do Firebase por excesso de tentativas (009 FR-024).
    if (c === 'auth/too-many-requests') {
      return { ok: false, reason: 'too_many_attempts' };
    }
    if (ERROS_DE_CREDENCIAL.has(c)) {
      return { ok: false, reason: 'invalid_credentials' };
    }
    return { ok: false, reason: 'network' };
  }
}

/**
 * Sessão salva pelo Firebase Auth; sem sessão ou sem documento válido, null (FR-005). Sem rede,
 * usa a cópia da mesma conta (010 FR-002); sem cópia, o erro sobe para a tela de "TENTAR
 * NOVAMENTE" (009 FR-007).
 */
export async function restaurar(): Promise<ResponsavelPublico | null> {
  const a = iniciar();
  await a.authStateReady();
  const user = a.currentUser;
  if (!user) {
    // O Keychain do iOS sobrevive à desinstalação; a sessão não (010 FR-004).
    await apagarCopia();
    return null;
  }
  try {
    return await lerResponsavel(user.uid);
  } catch (erro) {
    const copia = await lerCopia(user.uid);
    if (copia) {
      return copia;
    }
    throw erro;
  }
}

/** Relê o documento do usuário atual para o puxar para atualizar (009 FR-004, FR-005). */
export async function recarregar(): Promise<ResponsavelPublico> {
  const user = iniciar().currentUser;
  if (!user) {
    throw new Error('sem sessão');
  }
  const responsavel = await lerResponsavel(user.uid);
  if (!responsavel) {
    throw new Error('documento inválido');
  }
  return responsavel;
}

export async function sair(): Promise<void> {
  await apagarCopia();
  await signOut(iniciar());
}

/**
 * Avisa quando a sessão do Firebase termina sem o SAIR do app: conta desativada ou senha trocada
 * em outro lugar. O SDK percebe isso ao renovar o token (009 FR-019). Devolve o cancelamento.
 */
export function observarSaida(aoSair: () => void): () => void {
  return onAuthStateChanged(iniciar(), user => {
    if (!user) {
      aoSair();
    }
  });
}
