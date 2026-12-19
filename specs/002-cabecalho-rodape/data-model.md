# Modelo de Dados: Cabeçalho e rodapé

## AlunoPublico (novo, derivado de `docs/responsaveis.json`)

| Campo | Tipo | Regra |
|---|---|---|
| rm | number | inteiro; identifica o aluno |
| primeiroNome | string | não vazio |
| sobrenome | string | não vazio |
| turma | string | não vazio |
| periodo | string | não vazio |

`agenda` e `boletim` ficam de fora até as features 003 e 004.

## ResponsavelPublico (alterado)

Troca `quantidadeAlunos` por `alunos: AlunoPublico[]`. Continua sem `cpf` e `senha`.

## SelectedStudentState

```text
{ status: 'loading' }
{ status: 'ready', aluno: AlunoPublico | null }   // null: responsável sem alunos
```

Ações: `RESTORED(aluno)`, `SELECTED(aluno)`.

Transições:

- `loading` → `ready`: na montagem, com o aluno lembrado válido ou a seleção inicial
  (FR-008, FR-009 provisório, FR-011).
- `ready` → `ready`: `SELECTED` (usado pela 005).

## Seleção lembrada (AsyncStorage)

- Banco `fiap-school`, chave `alunoSelecionado`, valor `{"responsavelId":number,"rm":number}`.
- Inválida (JSON quebrado, outro responsável, `rm` fora da lista): ignorada e apagada.
- Apagada no `signOut` (FR-012).

## Aba

`'agenda' | 'boletim'`, estado local da casca; não persiste. Começa em `'agenda'`.
