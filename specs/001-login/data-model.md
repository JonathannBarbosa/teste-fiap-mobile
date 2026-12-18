# Modelo de Dados (Fase 1): Login do responsável

**Feature**: [spec.md](./spec.md) | **Pesquisa**: [research.md](./research.md)

## Responsável (fonte: `docs/responsaveis.json`)

Campos usados nesta feature (os demais são lidos pelas features 003 a 005).

| Campo | Tipo | Regras |
|---|---|---|
| `id` | number | inteiro, único; identifica a sessão |
| `cpf` | string | 11 dígitos, sem máscara; DV válido (conferido nos dados) |
| `senha` | string | não vazia; usada só na comparação; nunca sai da camada de dados |
| `primeiroNome` | string | não vazio |
| `sobrenome` | string | não vazio |
| `alunos` | Aluno[] | tamanho ≥ 1 nos dados atuais; decide entre aulas e seleção (FR-007) |

Validação na fronteira: um type guard confere o formato de cada item ao carregar. Item
inválido gera erro de inicialização no desenvolvimento (dados do projeto, não do usuário).

Exposto para a UI (sem `senha`):

```text
ResponsavelPublico { id, primeiroNome, sobrenome, quantidadeAlunos }
```

## Sessão (AsyncStorage, chave `@fiap-school/session`)

| Campo | Tipo | Regras |
|---|---|---|
| `responsavelId` | number | deve existir nos dados; caso contrário a sessão é apagada (FR-009) |

Nunca contém senha nem CPF (FR-010, constitution VI).

## Estado do formulário de login (em memória, tela)

| Campo | Tipo | Regras |
|---|---|---|
| `cpfDigits` | string | só dígitos, máx. 11 (FR-002); exibido com máscara `XXX.XXX.XXX-XX` |
| `senha` | string | limpo após autenticar com sucesso (FR-010) |
| `status` | `idle` \| `loading` \| `error` | ver transições |

Derivado: `podeEnviar = cpfDigits.length === 11 && senha.length > 0 && status !== 'loading'` (FR-004, FR-005).

Transições:

```text
idle    --toque/enter com podeEnviar--> loading
loading --credenciais válidas--------> (sessão criada; senha limpa; sai da tela)
loading --inválidas ou DV inválido---> error
error   --edição de CPF ou senha-----> idle            (FR-008)
error   --toque/enter com podeEnviar--> loading
```

## Estado de autenticação (global, Context + `useReducer`)

| Estado | Significado | Tela |
|---|---|---|
| `restoring` | lendo a sessão salva na abertura | fundo do tema, sem conteúdo |
| `signedOut` | sem sessão válida | Login |
| `signedIn(responsavel)` | sessão válida | área autenticada (provisória, R6) |

Ações: `RESTORED(responsavel \| null)`, `SIGNED_IN(responsavel)`, `SIGNED_OUT`.
