import { FIREBASE_PROJECT_ID } from '@env';

export type ModoDados = 'firebase' | 'json';

/**
 * Firebase quando o .env tem a config; senão o JSON do teste com login por CPF
 * (specs/008-firebase research R8).
 */
export function modoDados(): ModoDados {
  return FIREBASE_PROJECT_ID ? 'firebase' : 'json';
}
