# Modelo de Dados: Seleção do aluno

## Aluno (existente, `AlunoPublico`)

`rm`, `primeiroNome`, `sobrenome`, `turma`, `periodo`. Sem campo novo.

Derivados (funções puras em `src/features/student/format.ts`):

- `nomeCompleto(aluno)`: `${primeiroNome} ${sobrenome}` em maiúsculas ("RAFAEL DA SILVA").
- `linhaAluno(aluno)`: `${turma} - RM ${rm} - ${periodo}` ("7EF - RM 12567 - Matutino"), a mesma
  linha do cabeçalho da 002.

## Aluno selecionado (`SelectedStudentState`, alterado)

| Estado | Quando |
|---|---|
| `loading` | lendo o aluno lembrado |
| `escolhendo` | novo: mais de um aluno e nenhum lembrado (FR-007) |
| `ready` + aluno | lembrado, único aluno (FR-008) ou escolhido nesta tela (FR-004) |
| `ready` + `null` | responsável sem alunos (fora do escopo; cabeçalho sem aluno) |

Transições: `loading → escolhendo | ready`; `escolhendo → ready` (escolha); `ready → ready`
(troca). Persistência: a mesma da 002 (id do responsável + RM), sem mudança.

## Modo da tela

`apos-login` (sem "FECHAR", sem destaque, voltar = "SAIR") ou `trocar` ("FECHAR", destaque do
selecionado, voltar = "FECHAR").
