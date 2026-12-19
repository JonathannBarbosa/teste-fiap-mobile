import type { AlunoPublico } from '../auth/data/responsaveis';

/** "RAFAEL DA SILVA" (specs/005-selecionar-aluno/data-model.md). */
export function nomeCompleto(aluno: AlunoPublico): string {
  return `${aluno.primeiroNome} ${aluno.sobrenome}`.toUpperCase();
}

/** "7EF - RM 12567 - Matutino": a mesma linha do cabeçalho da 002. */
export function linhaAluno(aluno: AlunoPublico): string {
  return `${aluno.turma} - RM ${aluno.rm} - ${aluno.periodo}`;
}
