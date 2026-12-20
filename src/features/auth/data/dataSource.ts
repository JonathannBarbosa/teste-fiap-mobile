import { authenticate, type AuthResult } from '../domain/authenticate';
import { isValidCpf } from '../domain/cpf';
import { emailDoCpf } from '../domain/email';
import type { ResponsavelPublico } from './responsaveis';
import { modoDados } from './modo';

export { modoDados } from './modo';
export type { ModoDados } from './modo';

// O SDK do Firebase só é carregado no modo firebase.
const firebase = (): typeof import('./firebase') => require('./firebase');

export type TipoLogin = 'cpf' | 'email';

/**
 * CPF (só dígitos) ou e-mail. No modo json só existe CPF. No modo firebase, o CPF vira o e-mail
 * interno da conta de CPF (FR-011).
 */
export async function entrar(
  tipo: TipoLogin,
  identificador: string,
  senha: string,
): Promise<AuthResult> {
  if (modoDados() === 'json') {
    return authenticate(identificador, senha);
  }
  if (tipo === 'cpf') {
    if (!isValidCpf(identificador)) {
      return { ok: false, reason: 'invalid_credentials' };
    }
    return firebase().entrar(emailDoCpf(identificador), senha);
  }
  return firebase().entrar(identificador, senha);
}

/** Só o modo firebase restaura por aqui; o modo json usa a sessão local da 001. */
export async function restaurarFirebase(): Promise<ResponsavelPublico | null> {
  return firebase().restaurar();
}

export async function recarregarFirebase(): Promise<ResponsavelPublico> {
  return firebase().recarregar();
}

export async function sairFirebase(): Promise<void> {
  await firebase().sair();
}

export function observarSaidaFirebase(aoSair: () => void): () => void {
  return firebase().observarSaida(aoSair);
}
