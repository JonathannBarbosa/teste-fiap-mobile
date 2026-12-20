# Plano de Implementação: Boletim do aluno

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Entrada**: especificação em `specs/004-boletim/spec.md`

## Resumo

Conteúdo da aba BOLETIM na casca da 002: título, seletor de ano ("7EF - 2025") com lista dos anos
do aluno, três cartões de trimestre que abrem a lista de disciplinas, e cada disciplina abre nota
e faltas ("-" quando ausentes). O ano e o que está aberto vivem na casca (FR-013). A casca passa a
rolar inteira, com o rodapé fixo, e a agenda segue a mesma regra (FR-010 da 004, FR-009 da 003).
Medidas lidas do PNG 1:1 do Figma porque o Figma MCP continua no limite do plano (research R8).

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6 (`strict`), React 19.3, React Native CLI 0.89.1

**Dependências Principais**: as da 001 a 003. Nenhuma dependência nova.

**Armazenamento**: nenhum novo; o estado do boletim não persiste (FR-013).

**Testes**: Jest 29 + `@testing-library/react-native` 14.

**Plataforma Alvo**: iOS (simulador, SPM) e Android (emulador).

**Tipo de Projeto**: app mobile (projeto único).

**Metas de Desempenho**: abrir/fechar responde em até 100 ms (SC-004); animações a 60 fps.

**Restrições**: só tokens do tema; animações ≤ 400 ms com `ReduceMotion.System`; tamanhos do
tema aplicados por `useTheme().sizes` (Restyle não resolve `sizes` em `width`/`height`).

**Escala/Escopo**: 3 alunos, até 2 anos, 3 trimestres × até 12 disciplinas; 1 tela, 4 estados.

## Constitution Check

*GATE: antes da Fase 0 e de novo após a Fase 1.*

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK com ressalva registrada. Medidas do PNG 1:1; fontes, pesos e raios estimados e inconsistências do desenho em research R8 (P2, P3). |
| II. Stack | OK. Sem dependência nova. |
| III. Design | OK. Tokens novos no tema (R1); seta do próprio Figma sem fundo (R2). |
| IV. Performance e animação | OK. Reanimated, ≤ 400 ms, `ReduceMotion.System` (R6); `ScrollView` para até 36 linhas (R5). |
| V. Qualidade | OK. Testes de formatação, componentes e fluxo (R7). |
| VI. Segurança | OK. Nada novo persistido; dados só de leitura do JSON, validados na carga. |
| VII. Simplicidade | OK. Estado na casca, sem Context novo (R4); formatação própria (R3). |

Pós-design: sem violações. Sem itens em Complexity Tracking.

## Pendências para aprovação

> Situação em 2026-12-20: todas resolvidas. As decisões finais, com os valores e os assets
> exportados do Figma, estão em [research.md](./research.md), seção "Conferência com o Figma".

- **P1** (R2): exportar do Figma a seta (`down-arrow-svgrepo-com`, SVG). Até lá, seta do PNG sem
  fundo. Mesma pendência P1 da 003.
- **P2** (R1): confirmar fontes e pesos marcados com * (seletor Regular 16, trimestre Bold 16,
  disciplina e nota Regular 12) e raios (seletor 8, cartão 6).
- **P3** (R8): **aprovada em 2026-12-19**: 16 entre cartões fechados e 24 depois de uma lista
  de disciplinas aberta; 32 do fim do conteúdo até o rodapé; texto da lista de anos a 19 da borda.

## Estrutura do Projeto

### Documentação (desta feature)

```text
specs/004-boletim/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/boletim-ui.md
└── tasks.md            # /speckit-tasks
```

### Código-fonte

```text
src/features/auth/data/responsaveis.ts     # AlunoPublico.boletim + validação
src/features/boletim/
├── format.ts                               # formatNota, formatFaltas, rótulos, anos, estado efetivo
├── BoletimScreen.tsx                       # título + seletor + trimestres
├── YearSelector.tsx                        # seletor + lista de anos
├── TrimesterCard.tsx                       # cartão + disciplinas
└── SubjectRow.tsx                          # disciplina + nota e faltas
src/features/shell/AuthenticatedShell.tsx   # ScrollView com cabeçalho; estado do boletim
src/features/agenda/LessonList.tsx          # sem ScrollView próprio (R5)
src/features/agenda/DaySelector.tsx         # seta com tintColor (R2)
src/assets/images/chevron-down.png          # seta sem fundo (R2)
src/theme/theme.ts                          # tokens novos (R1)
__tests__/                                  # testes novos (R7)
```

**Decisão de Estrutura**: pasta por feature; o boletim em `boletim/`. A aba BOLETIM deixa de usar
`TabTitleScreen`, que sai do projeto.

## Matriz de Rastreabilidade

| Requisito | Spec | Onde | Tasks | Teste |
|---|---|---|---|---|
| FR-001 | US1 c1 | BoletimScreen, PageTitle | T008, T012 | `App.test.tsx` |
| FR-002 | US1 c1 | YearSelector, anosDoAluno | T005, T006, T010, T012 | `format.test.ts`, `App.test.tsx` |
| FR-003 | US1 c1 | TrimesterCard | T011, T012 | `TrimesterCard.test.tsx` |
| FR-004 | US2 c1, c4, c5 | TrimesterCard | T013, T015, T017 | `TrimesterCard.test.tsx` |
| FR-005 | US2 c2, c4 | SubjectRow | T013, T016, T017 | `SubjectRow.test.tsx` |
| FR-006 | US2 c2 | formatNota, formatFaltas | T005, T006, T016 | `format.test.ts` |
| FR-007 | US2 c3 | formatNota, formatFaltas | T005, T006, T016 | `format.test.ts`, `SubjectRow.test.tsx` |
| FR-008 | US3 c1 a c3 | YearSelector | T018–T021 | `YearSelector.test.tsx`, `App.test.tsx` |
| FR-009 | US2 c8 | boletimEfetivo | T005, T006, T008 | `format.test.ts` (interface na 005) |
| FR-010 | US2 c9 | AuthenticatedShell (ScrollView) | T007, T014 | `App.test.tsx`, quickstart 6 e 11 |
| FR-011 | US2 c10 | YearSelector, TrimesterCard, SubjectRow | T015, T016, T020 | quickstart 2 e 12 |
| FR-012 | Conformidade visual c1 | tema, assets, comparação | T001, T002, T025 | quickstart 13 |
| FR-013 | US2 c6, c7; US3 c4 | AuthenticatedShell | T008, T014, T019, T021 | `App.test.tsx`, quickstart 7 e 9 |
| SC-001 | — | validação e formatação | T003–T006 | `format.test.ts`, `responsaveis.test.ts` |
| SC-002 | — | TrimesterCard, SubjectRow | T014 | `App.test.tsx` |
| SC-003 | — | YearSelector | T019 | `App.test.tsx` |
| SC-004 | — | TrimesterCard, SubjectRow | T023 | quickstart 2 |

## Complexity Tracking

Sem violações.
