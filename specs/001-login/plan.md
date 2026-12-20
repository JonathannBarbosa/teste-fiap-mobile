# Plano de Implementação: Login do responsável

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-17 | **Spec**: [spec.md](./spec.md)

**Entrada**: especificação em `specs/001-login/spec.md`

## Resumo

Tela de login com CPF (máscara e validação de dígitos verificadores) e senha, autenticada
contra `docs/responsaveis.json` com atraso simulado de cerca de 1 s. Sessão persistida no
AsyncStorage só com o id do responsável. A feature também monta a base do app: tema Restyle
com tokens do Figma, fonte Montserrat, Reanimated e o estado de autenticação (Context +
`useReducer`). Enquanto as features 002, 003 e 005 não existem, o login leva à tela
provisória (D1, aprovada).

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6 (`strict`), React 19.3, React Native CLI 0.89.1

**Dependências Principais**: `@shopify/restyle` 2.4.5, `react-native-reanimated` 4.8.1 +
`react-native-worklets` 0.14.x, `@react-native-async-storage/async-storage` 3.2.1,
`react-native-safe-area-context` (já presente). Dev: `@testing-library/react-native` 14.1.1.
Motivos em [research.md](./research.md) R3.

**Armazenamento**: AsyncStorage (sessão: `{ responsavelId }`); dados de leitura em
`docs/responsaveis.json`.

**Testes**: Jest 29 + `@testing-library/react-native`.

**Plataforma Alvo**: iOS (simulador, SPM) e Android (emulador).

**Tipo de Projeto**: app mobile (projeto único).

**Metas de Desempenho**: tela pronta para digitação em até 1 s (SC-004); animações a 60 fps na
UI thread.

**Restrições**: sem senha persistida nem em log; animações ≤ 400 ms e respeitando redução de
movimento; sem valores literais de estilo em componentes.

**Escala/Escopo**: 2 responsáveis nos dados; 1 tela + base do app.

## Constitution Check

*GATE: antes da Fase 0 e de novo após a Fase 1.*

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK. Tudo rastreia a Figma/requisitos/JSON. D1, P2, P3 e P4 aprovados. |
| II. Stack | OK. RN CLI, TS strict, Restyle, yarn, SPM (risco R4 com decisão registrada no research). |
| III. Design | OK. Tokens extraídos do Figma (R1); estados do contrato de UI. Logo atual em baixa resolução, aceito por enquanto (P2). |
| IV. Performance e animação | OK. Reanimated 4, ≤ 400 ms, `ReduceMotion.System` (R10). |
| V. Qualidade | OK. Testes unitários e de componente planejados (R11); gates `tsc`, `lint`, `test`. |
| VI. Segurança | OK. Sessão só com id; senha limpa após autenticar; erro genérico (R7, R8). |
| VII. Simplicidade | OK. 4 dependências de runtime, todas justificadas; sem lib de navegação nem de validação. |

Pós-design: sem violações. Sem itens em Complexity Tracking.

## Pendências para aprovação

> Situação em 2026-12-20: todas resolvidas. As decisões finais, com os valores e os assets
> exportados do Figma, estão em [research.md](./research.md), seção "Conferência com o Figma".

- **D1** (R6): aprovado em 2026-12-17. Tela provisória com "SAIR" provisório (research R6).
- **P4** (R9b): aprovado. Senha com asteriscos como no Figma.
- **P2** (R1): aprovado em 2026-12-17. Logo atual (PNG 250×40) por enquanto.
- **P3** (R9): aprovado. Foco vai sozinho para a senha ao completar 11 dígitos.
- Visual do carregamento (spec, Clarifications): implementado como o Figma até decisão (R2).

## Estrutura do Projeto

### Documentação (esta feature)

```text
specs/001-login/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── auth-service.md
│   └── login-screen-ui.md
└── tasks.md            # /speckit-tasks
```

### Código-fonte (raiz do repositório)

```text
App.tsx                         # providers: SafeArea, Restyle, Auth; troca login/tela provisória
index.js
babel.config.js                 # + react-native-worklets/plugin
react-native.config.js          # assets de fonte
jest.config.js / jest.setup.ts  # mocks oficiais: AsyncStorage, Reanimated
src/
├── theme/
│   └── theme.ts                # tokens do Figma (R1)
├── components/
│   ├── Box.ts / Text.ts        # primitivas Restyle
│   ├── UnderlineField.tsx      # rótulo + input + linha animada
│   └── PrimaryButton.tsx       # botão de rodapé: disabled/loading
├── features/auth/
│   ├── data/responsaveis.ts    # import do JSON + type guard
│   ├── domain/cpf.ts           # onlyDigits, formatCpf, isValidCpf
│   ├── domain/authenticate.ts  # atraso simulado, resultado genérico
│   ├── session/sessionStorage.ts
│   ├── state/AuthContext.tsx   # Context + useReducer
│   └── screens/LoginScreen.tsx
├── features/provisional/
│   └── AuthenticatedPlaceholderScreen.tsx   # D1, removido na 002/003
└── assets/
    ├── images/logo.png         # do Figma (node 3:1197)
    └── fonts/Montserrat-Regular.ttf, Montserrat-Medium.ttf
__tests__/
├── cpf.test.ts
├── authenticate.test.ts
├── sessionStorage.test.ts
├── authReducer.test.ts
└── LoginScreen.test.tsx
```

**Decisão de estrutura**: projeto único por feature (`src/features/<nome>`), com tema e
componentes compartilhados em `src/`. Os testes ficam em `__tests__/` na raiz, onde o template
já coloca os dele.

## Matriz de Rastreabilidade

| Requisito | Spec | Contrato | Teste | Task |
|---|---|---|---|---|
| FR-001 | US1 | auth-service `authenticate` | authenticate.test | T012, T016, T018 |
| FR-002 | US1-1 | `onlyDigits`, `formatCpf` | cpf.test, LoginScreen.test | T010, T011, T017, T022 |
| FR-003 | US1-4 | UI senha | LoginScreen.test | T017, T019, T022 |
| FR-004 | US1-3 | `podeEnviar` | LoginScreen.test | T017, T020, T022 |
| FR-005 | US1-2 | atraso 1 s, bloqueio | authenticate.test, LoginScreen.test | T016–T018, T020, T022 |
| FR-006 | US2-1/2 | `invalid_credentials` | authenticate.test, LoginScreen.test | T025–T027 |
| FR-007 | US1-2 | `quantidadeAlunos` | authReducer.test, quickstart #9 | T013, T014, T021, T022, T024 |
| FR-008 | US2-3 | transição error→idle | LoginScreen.test | T026, T027 |
| FR-009 | US3 | `restoreSession` | sessionStorage.test, quickstart #10 | T028–T031 |
| FR-010 | — | sessão só com id | sessionStorage.test | T022, T028, T030 |
| FR-011 | — | UI sem links | LoginScreen.test | T017 |
| FR-012 | — | R10 | quickstart #1, #3 | T019, T020, T023, T027 |
| FR-013 | — | login-screen-ui | quickstart #12 | T008, T034 |
| FR-014 | Bordas | `isValidCpf` | cpf.test, authenticate.test | T010, T011, T025 |
| FR-015 | US1-5/6 | UI teclado | LoginScreen.test, quickstart #4 | T017, T022 |
| SC-001 | US1 | `authenticate` | authenticate.test | T016 |
| SC-002 | US2 | `invalid_credentials` | authenticate.test, LoginScreen.test | T025, T026 |
| SC-003 | US3 | `restoreSession` | App.test, quickstart #10 | T029, T033 |
| SC-004 | — | abertura ≤ 1 s | quickstart #13 | T033 |
| SC-005 | — | login-screen-ui | quickstart #12 | T034 |

## Complexity Tracking

Sem violações da constitution.
