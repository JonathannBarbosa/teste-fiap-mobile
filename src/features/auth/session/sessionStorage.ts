import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { findById, toPublico } from '../data/responsaveis';
import type { ResponsavelPublico } from '../data/responsaveis';

// AsyncStorage v3: banco próprio do app. Guarda só o id do responsável (FR-010).
const storage = createAsyncStorage('fiap-school');
export const SESSION_KEY = 'session';

type StoredSession = { responsavelId: number };

function parse(raw: string | null): StoredSession | null {
  if (raw === null) {
    return null;
  }
  try {
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === 'object' &&
      value !== null &&
      Number.isInteger((value as StoredSession).responsavelId)
    ) {
      return { responsavelId: (value as StoredSession).responsavelId };
    }
  } catch {
    // valor malformado: tratado como sessão inválida abaixo
  }
  return null;
}

export async function saveSession(responsavelId: number): Promise<void> {
  const session: StoredSession = { responsavelId };
  await storage.setItem(SESSION_KEY, JSON.stringify(session));
}

export async function clearSession(): Promise<void> {
  await storage.removeItem(SESSION_KEY);
}

/** Sessão inexistente, malformada ou de responsável removido: apaga e devolve null (FR-009). */
export async function restoreSession(): Promise<ResponsavelPublico | null> {
  const raw = await storage.getItem(SESSION_KEY);
  const session = parse(raw);
  const responsavel = session ? findById(session.responsavelId) : undefined;
  if (!responsavel) {
    if (raw !== null) {
      await clearSession();
    }
    return null;
  }
  return toPublico(responsavel);
}

/** Acesso direto ao armazenamento, só para testes. */
export const sessionStorageForTests = storage;
