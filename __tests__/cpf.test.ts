import {
  formatCpf,
  isValidCpf,
  onlyDigits,
} from '../src/features/auth/domain/cpf';
import responsaveis from '../docs/responsaveis.json';

describe('onlyDigits (FR-002)', () => {
  it('descarta caracteres não numéricos', () => {
    expect(onlyDigits('969.294.560-04')).toBe('96929456004');
    expect(onlyDigits('9a6b9')).toBe('969');
  });

  it('corta em 11 dígitos', () => {
    expect(onlyDigits('969294560041234')).toBe('96929456004');
  });
});

describe('formatCpf (FR-002)', () => {
  it.each([
    ['', ''],
    ['969', '969'],
    ['9692', '969.2'],
    ['969294', '969.294'],
    ['9692945', '969.294.5'],
    ['969294560', '969.294.560'],
    ['9692945600', '969.294.560-0'],
    ['96929456004', '969.294.560-04'],
  ])('%s -> %s', (digits, masked) => {
    expect(formatCpf(digits)).toBe(masked);
  });
});

describe('isValidCpf (FR-014)', () => {
  it('aceita todos os CPFs dos dados', () => {
    for (const r of responsaveis) {
      expect(isValidCpf(r.cpf)).toBe(true);
    }
  });

  it.each(['11111111111', '00000000000', '96929456005', '9692945600', ''])(
    'rejeita %s',
    cpf => {
      expect(isValidCpf(cpf)).toBe(false);
    },
  );
});
