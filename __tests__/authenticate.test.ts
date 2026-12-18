import {
  authenticate,
  SIMULATED_DELAY_MS,
} from '../src/features/auth/domain/authenticate';
import type { AuthResult } from '../src/features/auth/domain/authenticate';

async function run(cpf: string, senha: string): Promise<AuthResult> {
  const promise = authenticate(cpf, senha);
  await jest.advanceTimersByTimeAsync(SIMULATED_DELAY_MS);
  return promise;
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

describe('authenticate', () => {
  it('não resolve antes do atraso simulado (FR-005)', async () => {
    let done = false;
    authenticate('96929456004', '123456').then(() => {
      done = true;
    });
    await jest.advanceTimersByTimeAsync(SIMULATED_DELAY_MS - 1);
    expect(done).toBe(false);
    await jest.advanceTimersByTimeAsync(1);
    expect(done).toBe(true);
  });

  it('autentica o Gustavo sem expor senha nem CPF (FR-001, FR-010)', async () => {
    const result = await run('96929456004', '123456');
    expect(result).toEqual({
      ok: true,
      responsavel: {
        id: 1,
        primeiroNome: 'Gustavo',
        sobrenome: 'da Silva',
        quantidadeAlunos: 2,
      },
    });
  });

  it('autentica a Adelaide (SC-001)', async () => {
    const data = require('../docs/responsaveis.json');
    const adelaide = data.find((r: { id: number }) => r.id === 2);
    const result = await run(adelaide.cpf, adelaide.senha);
    expect(result.ok && result.responsavel.quantidadeAlunos).toBe(1);
  });

  it.each([
    ['senha errada', '96929456004', 'errada'],
    ['CPF válido inexistente', '52998224725', '123456'],
    ['CPF com DV inválido', '11111111111', '123456'],
  ])('%s -> credencial inválida (FR-006, FR-014)', async (_, cpf, senha) => {
    expect(await run(cpf, senha)).toEqual({
      ok: false,
      reason: 'invalid_credentials',
    });
  });
});
