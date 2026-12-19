/** Formato mínimo `x@y.z`, sem espaços (specs/008-firebase research R7). */
/**
 * E-mail interno da conta de login por CPF no Firebase Auth (specs/008-firebase FR-011). O CPF
 * vira o e-mail sem nenhuma consulta antes de autenticar.
 */
export function emailDoCpf(cpfDigits: string): string {
  return `${cpfDigits}@cpf.fiapschool.app`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
