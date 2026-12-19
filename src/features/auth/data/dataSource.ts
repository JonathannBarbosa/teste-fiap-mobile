import { FIREBASE_PROJECT_ID } from '@env';
import { authenticate, type AuthResult } from '../domain/authenticate';
import type { ResponsavelPublico } from './responsaveis';

export type ModoDados = 'firebase' | 'json';

/**
 * Firebase quando o .env tem a config; senão o JSON do teste com login por CPF
 * (specs/008-firebase research R8).
 */
export function modoDados(): ModoDados {
  return FIREBASE_PROJECT_ID ? 'firebase' : 'json';
}

// O SDK do Firebase só é carregado no modo firebase.
const firebase = () => import('./firebase');

/** E-mail no modo firebase, CPF (só dígitos) no modo json. */
export async function entrar(
  identificador: string,
  senha: string,
): Promise<AuthResult> {
  if (modoDados() === 'firebase') {
    return (await firebase()).entrar(identificador, senha);
  }
  return authenticate(identificador, senha);
}

/** Só o modo firebase restaura por aqui; o modo json usa a sessão local da 001. */
export async function restaurarFirebase(): Promise<ResponsavelPublico | null> {
  return (await firebase()).restaurar();
}

export async function sairFirebase(): Promise<void> {
  await (await firebase()).sair();
}
