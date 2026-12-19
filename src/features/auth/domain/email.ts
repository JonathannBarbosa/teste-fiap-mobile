/** Formato mínimo `x@y.z`, sem espaços (specs/008-firebase research R7). */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
