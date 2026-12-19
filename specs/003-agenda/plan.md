# Plano de Implementação: Agenda de aulas do aluno

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Entrada**: especificação em `specs/003-agenda/spec.md`

## Resumo

Conteúdo da aba AGENDA na casca da 002: título, seletor de dia ("16 de março, domingo") com
lista dos 7 dias da agenda do aluno, e a lista de aulas do dia (horário e disciplina) ou o
estado "Sem aulas neste dia" com a ilustração. O dia escolhido vive na casca, para continuar o
mesmo ao alternar de aba (FR-012), e volta ao dia inicial ao trocar de aluno ou reabrir o app.
Medidas lidas do PNG 1:1 do Figma porque o Figma MCP atingiu o limite do plano (ADR 0003).

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6 (`strict`), React 19.3, React Native CLI 0.89.1

**Dependências Principais**: as da 001/002. Nenhuma dependência nova (formatação de datas no
projeto, R3).

**Armazenamento**: nenhum novo; o dia escolhido não persiste (FR-012).

**Testes**: Jest 29 + `@testing-library/react-native` 14.

**Plataforma Alvo**: iOS (simulador, SPM) e Android (emulador).

**Tipo de Projeto**: app mobile (projeto único).

**Metas de Desempenho**: lista do dia visível em até 300 ms após a escolha (SC-004); animações
a 60 fps na UI thread.

**Restrições**: só tokens do tema; animações ≤ 400 ms com `ReduceMotion.System`.

**Escala/Escopo**: 3 alunos × 7 dias × até 6 aulas; 1 tela com 3 estados.

## Constitution Check

*GATE: antes da Fase 0 e de novo após a Fase 1.*

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK com ressalva registrada. Medidas do PNG 1:1 do Figma; fonte e peso estimados ficam provisórios (ADR 0003) e são conferidos na comparação final. |
| II. Stack | OK. Sem dependência nova. |
| III. Design | OK. Tokens novos no tema (R1); ilustração e seta saem do Figma (P1). |
| IV. Performance e animação | OK. Reanimated, ≤ 400 ms, `ReduceMotion.System` (R6); `ScrollView` basta para 6 itens (R5). |
| V. Qualidade | OK. Testes de datas, seletor, lista e fluxo (R7). |
| VI. Segurança | OK. Nada novo persistido; dados só de leitura do JSON. |
| VII. Simplicidade | OK. Formatação de data própria (R3); estado do dia na casca, sem Context novo (R4). |

Pós-design: sem violações. Sem itens em Complexity Tracking.

## Pendências para aprovação

- **P1** (R2): exportar do Figma a ilustração "Sem aulas" (PNG @1x/@2x/@3x) e a seta do seletor
  (`down-arrow-svgrepo-com`, SVG) para `docs/figma/`. Até lá, recorte 1:1 do PNG de referência.
- **P2** (R1): confirmar fontes e pesos marcados com * (seletor e dias Regular 16, horário
  Regular 12, disciplina Medium 16, "Sem aulas neste dia" Regular 20). Até lá, ficam esses.
- **P3** (R1, R5): sem resposta do responsável do projeto em 2026-12-19; seguem provisórios e
  são conferidos na comparação final: recuo das aulas igual ao da primeira linha (40) em todas;
  lista de dias aberta sobrepõe as aulas; animações e acessibilidade no padrão da 001/002.

## Estrutura do Projeto

### Documentação (desta feature)

```text
specs/003-agenda/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/agenda-ui.md
└── tasks.md            # /speckit-tasks
```

### Código-fonte

```text
src/features/auth/data/responsaveis.ts    # AlunoPublico.agenda + validação
src/features/agenda/
├── dates.ts                               # formatDia, diaInicial, aulasDoDia
├── AgendaScreen.tsx                       # título + seletor + conteúdo
├── DaySelector.tsx                        # seletor + lista de dias
├── LessonList.tsx                         # aulas do dia
└── EmptyDay.tsx                           # ilustração + "Sem aulas neste dia"
src/features/shell/
├── AuthenticatedShell.tsx                 # estado { rm, dia }; AgendaScreen na aba agenda
├── PageTitle.tsx                          # título extraído de TabTitleScreen
└── TabTitleScreen.tsx                     # fica só para BOLETIM até a 004
src/assets/images/
├── empty-day.png (+@2x, @3x)              # P1
└── chevron-down.png (+@2x, @3x)           # P1
src/theme/theme.ts                         # tokens novos (R1)
__tests__/                                 # testes novos (R7)
docs/adr/0003-medidas-agenda-do-png.md
```

**Decisão de Estrutura**: pasta por feature; a agenda em `agenda/`. O título vira
`PageTitle`, reaproveitado pela agenda e pela futura tela de boletim.

## Matriz de Rastreabilidade

| Requisito | Onde | Tasks |
|---|---|---|
| FR-001 | AgendaScreen, PageTitle, casca | ver tasks.md |
| FR-002 | AgendaScreen, aulasDoDia | ver tasks.md |
| FR-003 | LessonList | ver tasks.md |
| FR-004 | DaySelector, formatDia | ver tasks.md |
| FR-005 | DaySelector | ver tasks.md |
| FR-006 | DaySelector | ver tasks.md |
| FR-007 | EmptyDay | ver tasks.md |
| FR-008 | AuthenticatedShell (dia por `rm`) | ver tasks.md |
| FR-009 | LessonList (`ScrollView`) | ver tasks.md |
| FR-010 | DaySelector, LessonList, EmptyDay | ver tasks.md |
| FR-011 | tema, assets, comparação | ver tasks.md |
| FR-012 | AuthenticatedShell | ver tasks.md |
| SC-001 a SC-004 | testes e quickstart | ver tasks.md |

## Complexity Tracking

Sem violações.
