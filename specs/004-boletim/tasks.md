# Tasks: Boletim do aluno

**Entrada**: documentos de design em `specs/004-boletim/`

**Pré-requisitos**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/boletim-ui.md](./contracts/boletim-ui.md),
[quickstart.md](./quickstart.md)

**Testes**: obrigatórios pela constitution V (Jest para regras; Testing Library para
componentes e fluxo). Escrever o teste antes do código; cada teste deve falhar antes.

**Organização**: por história de usuário da spec (US1 e US2 P1; US3 P3, bônus).

**Regra de layout**: seguir o Figma (página "Boletim") sem acrescentar nada visual. Valores
provisórios só os de research R8 e das pendências P1 e P2; P3 aprovada. Tamanhos do tema por
`useTheme().sizes` (Restyle não resolve `sizes` em `width`/`height`).

## Formato: `[ID] [P?] [Story] Descrição`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US3)
- Commits: Conventional Commits citando a spec, ex.: `feat(boletim): ... [004-boletim FR-004]`

---

## Fase 1: Setup

**Objetivo**: seta sem fundo e tokens.

- [X] T001 [P] Gerar `src/assets/images/chevron-down.png` sem fundo a partir do recorte 14 × 8 de `docs/figma/aulas.png` (frame "Aulas - Sem aulas", x 360–373, y 315–322 do frame; frame em x 454, y 124 do PNG): para cada pixel, alfa = (pixel − `#262626`) / (`#29F4D5` − `#262626`) pela média dos canais, limitado a 0–1, cor `#29F4D5` (research R2)
- [X] T002 Adicionar ao tema em `src/theme/theme.ts`, sem tocar nos tokens existentes: paleta `gray4D` `#4D4D4D` e cor `card`; `borderRadii` `card` 6; espaçamentos `cardInset` 12, `yearListInset` 19, `subjectInset` 14, `contentBottom` 32, `subjectListTop` 6, `gradeLineGap` 4, `gradeBottom` 9, `gradeValueGap` 14; tamanhos `trimesterHeight` 90, `subjectRowHeight` 37; variantes `trimesterLabel` (Bold 16, lh 20, `primary`), `subjectName` (Regular 12, lh 15, branco), `grade` (Regular 12, lh 15, branco); comentário citando research R1 e R8 nos valores com * (research R1)

**Checkpoint**: `yarn tsc --noEmit` passa.

---

## Fase 2: Fundação

**Objetivo**: dados do boletim, formatação, rolagem da tela inteira e estado na casca.

- [X] T003 [P] Em `__tests__/responsaveis.test.ts` e `test/fixtures.ts`: alunos públicos com `boletim` (fixtures leem o boletim do JSON, como a agenda); Rafael tem 2025 (7EF) e 2024 (6EF); Joana e Bianca só 2025; Rafael 2025 1º trimestre começa por Língua Portuguesa 9.5 / 0; 2º e 3º de 2025 com `null`; Bianca tem 11 disciplinas no 1º trimestre e 12 nos demais
- [X] T004 Em `src/features/auth/data/responsaveis.ts`: tipos `ResultadoDisciplina`, `Trimestre`, `BoletimAnual`, `AlunoPublico.boletim`, validação (ano de 4 dígitos, turma não vazia, trimestre 1–3, nome não vazio, nota `null` ou 0–10, faltas `null` ou inteiro ≥ 0) e cópia em `toPublico` (data-model)
- [X] T005 [P] Testes em `__tests__/boletim-format.test.ts`: `formatNota` (9.5 → "9,5", 8 → "8,0", 10 → "10,0", `null` → "-"), `formatFaltas` (0 → "0", `null` → "-"), `rotuloTrimestre(1)` → "1° TRIMESTRE" (sinal de grau U+00B0, research R3), `rotuloAno` → "7EF - 2025", `anosDoAluno` (Rafael: 2025 antes de 2024), `boletimEfetivo` (mesmo `rm` e ano existente → estado; outro `rm` ou ano inexistente → ano mais recente e nada aberto; aluno `null` ou sem boletim → `null`); para todas as disciplinas de todos os alunos do JSON, nota e faltas formatadas batem com os dados (SC-001, FR-006, FR-007, FR-009)
- [X] T006 Implementar `src/features/boletim/format.ts` com as funções de T005 e o tipo `EstadoBoletim` (research R3, R4)
- [X] T007 Rolagem da tela inteira (research R5, FR-010 da 004, FR-009 da 003): em `src/features/shell/AuthenticatedShell.tsx`, `ScrollView` `testID="shell-scroll"` com `Header` e o conteúdo da aba, `paddingBottom` `contentBottom`, e `TabBar` fora dele; em `src/features/agenda/LessonList.tsx`, trocar o `ScrollView` por `View` (`testID="agenda-lessons"` mantido) e ajustar `__tests__/LessonList.test.tsx`; em `src/features/agenda/DaySelector.tsx`, seta com `tintColor` `primary` (research R2); testes atuais continuam passando
- [X] T008 Em `AuthenticatedShell.tsx`: estado `EstadoBoletim` com `rm`; na aba `boletim` renderiza `src/features/boletim/BoletimScreen.tsx` (por ora só `PageTitle` "BOLETIM") com `aluno`, estado efetivo por `boletimEfetivo`, `onChangeAno` e `onToggle`; remover `src/features/shell/TabTitleScreen.tsx` (research R4, FR-001, FR-013)

**Checkpoint**: `yarn test` passa; a tela inteira rola com o rodapé fixo; BOLETIM mostra o título.

---

## Fase 3: História de Usuário 1 - Ver o boletim do ano (P1) 🎯 MVP

**Objetivo**: seletor de ano e os três trimestres fechados.

**Teste independente**: com Rafael, "7EF - 2025" e os três trimestres fechados.

- [X] T009 [P] [US1] Testes em `__tests__/YearSelector.test.tsx` (fechado: mostra "7EF - 2025", `collapsed`) e `__tests__/TrimesterCard.test.tsx` (fechado: "1° TRIMESTRE", `collapsed`, sem disciplinas) (FR-002, FR-003)
- [X] T010 [US1] Criar `src/features/boletim/YearSelector.tsx` (estado fechado): caixa `surface`, raio `s`, altura `selectorHeight`, margem horizontal `s`, a `s` do título; texto `selector` a `cardInset` da esquerda; seta `chevron-down.png` (`chevronWidth` × `chevronHeight`, `tintColor` `primary`) a `cardInset` da direita, girando 180° com `withTiming` 200 ms; `testID="boletim-year-selector"`, `accessibilityRole="button"`, `expanded` (research R1, R6)
- [X] T011 [US1] Criar `src/features/boletim/TrimesterCard.tsx` (estado fechado): `Pressable` com caixa `card`, raio `card`, altura `trimesterHeight`, margem horizontal `s`; texto `trimesterLabel` a `cardInset`; seta a `cardInset` da direita; `testID="boletim-trimester-<n>"`, `expanded` (research R1)
- [X] T012 [US1] Em `BoletimScreen.tsx`: `PageTitle`, `YearSelector` com `rotuloAno` do ano efetivo e um `TrimesterCard` por trimestre do ano, `s` entre cartões fechados e `s` abaixo do seletor (research R1, P3, FR-001 a FR-003)

**Checkpoint**: frame "Boletim - Dropdown de ano fechado" reproduzido.

---

## Fase 4: História de Usuário 2 - Ver notas e faltas por disciplina (P1)

**Objetivo**: trimestres e disciplinas que abrem e fecham.

**Teste independente**: abrir "1° TRIMESTRE" e "LÍNGUA PORTUGUESA" mostra "Nota: 9,5" e "Faltas: 0".

- [X] T013 [P] [US2] Testes em `__tests__/TrimesterCard.test.tsx` (tocar chama `onToggle('t1')`; aberto lista as disciplinas em maiúsculas com `boletim-subject-1-<i>`, `expanded`) e `__tests__/SubjectRow.test.tsx` (fechada sem nota; aberta com "Nota:" / "9,5" e "Faltas:" / "0" em `boletim-grade-1-0` e `boletim-absences-1-0`; com `null` mostra "-"; tocar chama `onToggle('t1:0')`) (FR-004 a FR-007)
- [X] T014 [P] [US2] Teste de fluxo em `__tests__/App.test.tsx`: Gustavo vai a BOLETIM, abre "1° TRIMESTRE" e "LÍNGUA PORTUGUESA" (9,5 e 0), abre "2° TRIMESTRE" e uma disciplina ("-"), 1º continua aberto; vai a AGENDA e volta com tudo aberto; reabrir o app volta a "7EF - 2025" com tudo fechado; `shell-scroll` contém o cabeçalho (FR-004, FR-010, FR-013, SC-002)
- [X] T015 [US2] Em `TrimesterCard.tsx`, estado aberto: seta gira 180° (200 ms); lista de `SubjectRow` abaixo do cartão com `paddingTop` `subjectListTop`, `FadeIn`/`FadeOut` 200 ms, e `marginBottom` `xs` quando aberto (24 até o próximo cartão = 8 + 16 do `marginTop` dele, P3); bloco com `LinearTransition` 200 ms; tudo com `ReduceMotion.System` (research R6, FR-004, FR-011)
- [X] T016 [US2] Criar `src/features/boletim/SubjectRow.tsx`: linha `Pressable` de altura `subjectRowHeight` com nome (`subjectName`, maiúsculas) a `subjectInset` da esquerda e seta (`tintColor` `primary`) a `cardInset` da direita, girando 200 ms; aberta, "Nota:" e "Faltas:" (`grade`) com o valor a `gradeValueGap` do rótulo, `gradeLineGap` entre as linhas e `gradeBottom` depois, entrando com `FadeIn` 200 ms; `expanded`; testIDs do contrato (research R1, R6, FR-005 a FR-007)
- [X] T017 [US2] Em `BoletimScreen.tsx`, passar `abertos` e `onToggle` para cartões e disciplinas (chaves `t<n>` e `t<n>:<i>`) (FR-004, FR-005)

**Checkpoint**: frames "Dropdown de trimestre aberto" e "Detalhes das notas e faltas" reproduzidos.

---

## Fase 5: História de Usuário 3 - Ver anos anteriores (P3, bônus)

**Objetivo**: lista de anos no seletor.

**Teste independente**: Rafael escolhe "6EF - 2024" e vê os trimestres de 2024.

- [X] T018 [P] [US3] Testes em `__tests__/YearSelector.test.tsx`: tocar abre `boletim-year-list` com "7EF - 2025" e "6EF - 2024" (`selected` no atual); escolher 2024 chama `onChange('2024')` e fecha; tocar aberto fecha sem `onChange` (FR-008)
- [X] T019 [P] [US3] Teste de fluxo em `__tests__/App.test.tsx`: Rafael escolhe 2024 e vê os trimestres fechados; vai a AGENDA e volta em "6EF - 2024"; com Joana lembrada, a lista só tem "2EM - 2025" (FR-008, FR-013, SC-003)
- [X] T020 [US3] Em `YearSelector.tsx`, lista aberta: painel absoluto a `dayListGap` abaixo, mesma largura, `surface`, raio `s`, padding vertical `xs`, linhas de `dayRowHeight` com texto `selector` a `yearListInset`, `zIndex`/`elevation` sobre os cartões, `FadeIn`/`FadeOut` 200 ms; testIDs `boletim-year-list` e `boletim-year-<ano>` (research R1, R6)
- [X] T021 [US3] Em `BoletimScreen.tsx` e na casca, `onChangeAno` grava `{ rm, ano, abertos: [] }` (trocar de ano fecha tudo, research R4) (FR-008)

**Checkpoint**: frame "Dropdown de ano aberto" reproduzido.

---

## Fase 6: Polimento e verificação

- [X] T022 Rodar `yarn tsc --noEmit`, `yarn lint` e `yarn test`; corrigir o que falhar
- [X] T023 Executar o roteiro de [quickstart.md](./quickstart.md) no simulador iPhone 17, com o usuário validando, incluindo a agenda rolando inteira (passo 11) e o passo 14 (resposta ao toque em até 100 ms, SC-004)
- [X] T024 Executar o mesmo roteiro no emulador Android (`yarn android --active-arch-only`) (validado pelo responsável no emulador Android API 37 em 2026-12-19)
- [X] T025 Comparar os quatro estados com `docs/figma/boletim.png`; obrigatório antes do merge: conferir valores de research R8 e conferir o símbolo "°" de "1° TRIMESTRE" contra o PNG; trocar a seta pelo export do Figma quando P1 chegar (feito em 2026-12-19 com os nós do Figma; ver research.md, "Conferência com o Figma")
- [X] T026 [P] Atualizar `README.md` (boletim, rolagem) e a seção "Estado atual" do `CLAUDE.md`

---

## Dependências e ordem de execução

- Fase 1 → Fase 2 → histórias → Fase 6.
- US1, US2 e US3 dependem da Fase 2; T012, T017 e T021 editam `BoletimScreen.tsx` e vão em
  sequência; T015 depende de T011; T020 depende de T010.
- Dentro de cada história: testes antes da implementação.

## Exemplo paralelo: Fase 2

```text
T003 teste dos dados   | T005 teste da formatação
T004 dados             | T006 formatação
          T007 rolagem (independente)  →  T008 casca (após T004, T006)
```

## Estratégia de implementação

1. MVP: Fases 1 e 2, US1 e US2. Validar no simulador: trimestres, notas e faltas.
2. US3 (anos anteriores, bônus).
3. Fase 6 com validação do usuário em iOS e Android.
