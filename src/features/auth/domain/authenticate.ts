import { findByCpf, toPublico } from '../data/responsaveis';
import type { ResponsavelPublico } from '../data/responsaveis';
import { isValidCpf } from './cpf';

/** Atraso simulado para o estado de carregamento ficar visível (FR-005). */
export const SIMULATED_DELAY_MS = 1000;

export type AuthResult =
  | { ok: true; responsavel: ResponsavelPublico }
  | {
      ok: false;
      reason: 'invalid_credentials' | 'network' | 'too_many_attempts';
    };

const wait = (ms: number) =>
  new Promise<void>(resolve => setTimeout(resolve, ms));

/**
 * Autentica pelo CPF (só dígitos) e senha (FR-001). Qualquer falha devolve o
 * mesmo resultado, sem indicar o campo errado (FR-006, FR-014).
 */
export async function authenticate(
  cpfDigits: string,
  senha: string,
): Promise<AuthResult> {
  await wait(SIMULATED_DELAY_MS);
  const responsavel = isValidCpf(cpfDigits) ? findByCpf(cpfDigits) : undefined;
  if (!responsavel || responsavel.senha !== senha) {
    return { ok: false, reason: 'invalid_credentials' };
  }
  return { ok: true, responsavel: toPublico(responsavel) };
}
