const CPF_LENGTH = 11;

/** Mantém só dígitos, no máximo 11 (FR-002). */
export function onlyDigits(input: string): string {
  return input.replace(/\D/g, '').slice(0, CPF_LENGTH);
}

/** Máscara progressiva XXX.XXX.XXX-XX (FR-002). */
export function formatCpf(digits: string): string {
  const d = onlyDigits(digits);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean);
  const base = parts.join('.');
  return d.length > 9 ? `${base}-${d.slice(9)}` : base;
}

function checkDigit(digits: string, length: number): number {
  let sum = 0;
  for (let i = 0; i < length; i++) {
    sum += Number(digits[i]) * (length + 1 - i);
  }
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
}

/** 11 dígitos, não repetidos, com dígitos verificadores válidos (FR-014). */
export function isValidCpf(digits: string): boolean {
  if (!/^\d{11}$/.test(digits) || /^(\d)\1{10}$/.test(digits)) {
    return false;
  }
  return (
    checkDigit(digits, 9) === Number(digits[9]) &&
    checkDigit(digits, 10) === Number(digits[10])
  );
}
