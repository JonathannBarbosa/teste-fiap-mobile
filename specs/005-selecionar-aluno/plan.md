# Plano de Implementação: Seleção do aluno

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Entrada**: especificação em `specs/005-selecionar-aluno/spec.md`

## Resumo

Tela "Escolha o perfil que você quer visualizar" com um cartão por aluno. Abre logo após o login
para quem tem mais de um aluno e nenhum lembrado (sem "FECHAR"; voltar do Android = "SAIR") e por
"TROCAR PERFIL" (com "FECHAR" e o selecionado destacado). Substitui a seleção provisória do
primeiro aluno da 002 (research R11 da 002). Medidas do PNG 1:1 do Figma (research R1).

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6 (`strict`), React 19.3, React Native CLI 0.89.1

**Dependências Principais**: as da 001 a 004. Nenhuma dependência nova (`Modal` e `BackHandler`
do React Native).

**Armazenamento**: o mesmo aluno lembrado da 002 (id do responsável + RM). Nada novo.

**Testes**: Jest 29 + `@testing-library/react-native` 14.

**Plataforma Alvo**: iOS (simulador, SPM) e Android (emulador).

**Tipo de Projeto**: app mobile (projeto único).

**Metas de Desempenho**: trocar de aluno em até 2 toques (SC-002); animações a 60 fps.

**Restrições**: só tokens do tema; animações ≤ 400 ms com `ReduceMotion.System`; tamanhos por
`useTheme().sizes`.

**Escala/Escopo**: até 2 alunos por responsável nos dados; 1 tela, 2 modos.

## Constitution Check

*GATE: antes da Fase 0 e de novo após a Fase 1.*

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK com ressalva registrada. Medidas do PNG 1:1; fontes e raio estimados (P2); inconsistências em R8 (P3). "FECHAR" escondido após o login decidido no clarify. |
| II. Stack | OK. Sem dependência nova. |
| III. Design | OK. Tokens novos no tema (R1); X do próprio Figma sem fundo (R2). |
| IV. Performance e animação | OK. Reanimated, ≤ 400 ms, `ReduceMotion.System` (R6). |
| V. Qualidade | OK. Testes de estado, componente e fluxo (R7). |
| VI. Segurança | OK. Nada novo persistido; "SAIR" reusado no voltar do Android. |
| VII. Simplicidade | OK. `Modal` e `BackHandler` nativos; um componente com 2 modos (R3). |

Pós-design: sem violações. Sem itens em Complexity Tracking.

## Pendências para aprovação

> Situação em 2026-12-20: todas resolvidas. As decisões finais, com os valores e os assets
> exportados do Figma, estão em [research.md](./research.md), seção "Conferência com o Figma".

- **P1** (R2): exportar do Figma o ícone X (SVG). Até lá, X do PNG sem fundo.
- **P2** (R1): confirmar fontes e raio marcados com * ("FECHAR" Bold 16, título Regular 24,
  nome Medium 16, linha Regular 16, raio 6).
- **P3** (R8): **decidida em 2026-12-19** ("seguir o layout do Figma"): recuo 16 nos cartões;
  distâncias do topo do Figma (título a 208), sem centralizar.

## Estrutura do Projeto

### Documentação (desta feature)

```text
specs/005-selecionar-aluno/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/student-select-ui.md
└── tasks.md            # /speckit-tasks
```

### Código-fonte

```text
src/features/student/
├── format.ts                    # nomeCompleto, linhaAluno
├── SelectedStudentContext.tsx   # estado escolhendo; sai selecaoInicial provisória (R4)
└── StudentSelectScreen.tsx      # tela, 2 modos (R3)
src/features/shell/AuthenticatedShell.tsx  # modo apos-login; Modal do modo trocar (R3, R5)
src/features/shell/Header.tsx               # usa linhaAluno
src/assets/images/close.png                 # X do Figma sem fundo (R2)
src/theme/theme.ts                          # tokens novos (R1)
__tests__/                                  # testes novos (R7)
```

**Decisão de Estrutura**: a tela fica em `student/`, junto do estado do aluno selecionado.

## Matriz de Rastreabilidade

| Requisito | Spec | Onde | Tasks | Teste |
|---|---|---|---|---|
| FR-001 | US1 c1 | StudentSelectScreen | T002, T007, T008, T012 | `StudentSelectScreen.test.tsx` |
| FR-002 | US1 c1 | StudentSelectScreen, format | T003, T004, T007, T008 | `student-format.test.ts` |
| FR-003 | US1 c3 | StudentSelectScreen | T007, T008 | `StudentSelectScreen.test.tsx` |
| FR-004 | US1 c2 | SelectedStudentContext | T005, T006, T013 | `App.test.tsx` |
| FR-005 | US1 c2 | AuthenticatedShell | T013, T014 | `App.test.tsx` |
| FR-006 | US2 c1, c2 | AuthenticatedShell (Modal) | T012–T014 | `App.test.tsx` |
| FR-007 | US3 c1, c2 | SelectedStudentContext, AuthenticatedShell | T005, T006, T010, T011 | `selectedStudent.test.ts`, `App.test.tsx` |
| FR-008 | US3 c3 | SelectedStudentContext | T005, T006, T010 | `App.test.tsx` |
| FR-009 | US1 c4 | AuthenticatedShell, Modal | T010, T011, T014 | `App.test.tsx` |
| FR-010 | US1 c5 | StudentSelectScreen | T008, T016 | quickstart 3 e 10 |
| FR-011 | Conformidade visual c1 | tema, assets, comparação | T001, T002, T008, T018 | quickstart 11 |
| FR-012 | US3 c4 | StudentSelectScreen | T009, T011 | `StudentSelectScreen.test.tsx` |
| FR-013 | US2 c2, US3 c5 | AuthenticatedShell (BackHandler, Modal) | T010, T011, T014, T017 | `App.test.tsx`, quickstart 8 e 9 |
| SC-001 | — | StudentSelectScreen | T007 | `StudentSelectScreen.test.tsx` |
| SC-002 | — | Header, StudentSelectScreen | T013 | `App.test.tsx` |
| SC-003 | — | AuthenticatedShell | T013 | `App.test.tsx` |

## Complexity Tracking

Sem violações.
