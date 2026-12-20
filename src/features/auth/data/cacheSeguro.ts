import * as Keychain from 'react-native-keychain';
import { carregarRemoto, type ResponsavelPublico } from './responsaveis';

// Cópia do documento do responsável para abrir sem internet, criptografada pelo sistema:
// Keychain no iOS, AES-GCM com chave no Keystore no Android (specs/010-dados-offline R1).
const OPCOES = {
  service: 'fiap-school.responsavel',
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  storage: Keychain.STORAGE_TYPE.AES_GCM_NO_AUTH,
};

/** Guarda a cópia ligada ao uid; falha nunca impede o uso do app (FR-001, FR-006). */
export async function guardarCopia(uid: string, dados: unknown): Promise<void> {
  try {
    await Keychain.setGenericPassword(uid, JSON.stringify(dados), OPCOES);
  } catch {
    // Sem cópia, o app só perde o modo sem internet.
  }
}

/** Cópia da mesma conta, validada como o Firestore; senão null (FR-002, FR-003). */
export async function lerCopia(
  uid: string,
): Promise<ResponsavelPublico | null> {
  try {
    const item = await Keychain.getGenericPassword({ service: OPCOES.service });
    if (!item || item.username !== uid) {
      return null;
    }
    return carregarRemoto(JSON.parse(item.password));
  } catch {
    return null;
  }
}

/** SAIR ou reabrir sem sessão apaga a cópia (FR-004). */
export async function apagarCopia(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({ service: OPCOES.service });
  } catch {
    // Nada a apagar ou Keychain indisponível.
  }
}
