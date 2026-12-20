# Tasks: Agenda de aulas do aluno

**Entrada**: documentos de design em `specs/003-agenda/`

**Pré-requisitos**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/agenda-ui.md](./contracts/agenda-ui.md),
[quickstart.md](./quickstart.md)

**Testes**: obrigatórios pela constitution V (Jest para regras; Testing Library para
componentes e fluxo). Escrever o teste antes do código; cada teste deve falhar antes.

**Organização**: por história de usuário da spec (US1 e US2 P1; US3 P2).

**Regra de layout**: seguir o Figma (página "Aulas") sem acrescentar nada visual. Valores
provisórios só os de research R8 e das pendências P1 a P3 do plano.

## Formato: `[ID] [P?] [Story] Descrição`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US3)
- Commits: Conventional Commits citando a spec, ex.: `feat(agenda): ... [003-agenda FR-004]`

---

## Fase 1: Setup

**Objetivo**: assets e tokens.

- [X] T001 [P] Recortar 1:1 de `docs/figma/aulas.png` (frame "Aulas - Sem aulas", topo do frame em y 124, x 454), sem alterar pixels: ilustração (frame x 45–368, y 372–565) para `src/assets/images/empty-day.png` e chevron do seletor (frame x 360–373, y 315–322) para `src/assets/images/chevron-down.png`; só @1x, provisório até P1 (research R8, research R2)
- [X] T002 Adicionar ao tema em `src/theme/theme.ts`, sem tocar nos tokens existentes: cor `surface` (`gray262`); `borderRadii` `s` 8; espaçamentos `screenPadding` 24, `dayListGap` 8, `markerGap` 11, `emptyIllustrationTop` 30, `emptyTextTop` 24; tamanhos `selectorHeight` 45, `dayRowHeight` 36, `lessonMarker` 6, `chevronWidth` 14, `chevronHeight` 8, `emptyIllustrationWidth` 324, `emptyIllustrationHeight` 194; variantes `selector` (Regular 16, lh 20, branco), `lessonTime` (Regular 12, lh 15, branco), `lessonSubject` (Medium 16, lh 20, branco), `emptyDay` (Regular 20, lh 24, branco, centro); comentário citando research R8 nos valores com * (research R1)

**Checkpoint**: assets no projeto; `yarn tsc --noEmit` passa.

---

## Fase 2: Fundação

**Objetivo**: dados da agenda, funções de data, título reaproveitável e dia escolhido na casca.

- [X] T003 [P] Em `__tests__/responsaveis.test.ts` e `test/fixtures.ts`: alunos públicos com `agenda` (7 dias, 16 a 22 de março de 2025; 16 e 22 sem aulas; Rafael 17/03 começa por "07:15 - 08:00" "Matemática I"); continuam sem `boletim`
- [X] T004 Em `src/features/auth/data/responsaveis.ts`: tipos `Aula` e `DiaAgenda`, `AlunoPublico.agenda`, validação (`dia` ISO válido, `horario` e `disciplina` não vazios) e cópia em `toPublico` (data-model)
- [X] T005 [P] Testes em `__tests__/dates.test.ts`: `formatDia` para os 7 dias de todos os alunos (ex.: `2025-03-16` → "16 de março, domingo", `2025-03-17` → "17 de março, segunda-feira", `2025-03-22` → "22 de março, sábado"); `diaInicial` (primeiro dia; agenda vazia → `null`); `aulasDoDia` (dia sem aulas e dia inexistente → `[]`); `diaEfetivo(estado, aluno)` (mesmo `rm` e dia existente → o dia; outro `rm` → dia inicial; `null` → dia inicial); aluno `null` ou agenda vazia → `null` e `AgendaScreen` mostra só o título (SC-001, SC-003, FR-008). O teste de interface da troca de aluno fica para a 005, quando "TROCAR PERFIL" tiver ação
- [X] T006 Implementar `src/features/agenda/dates.ts` com `formatDia`, `diaInicial`, `aulasDoDia` e `diaEfetivo`; meses e dias da semana em português no próprio arquivo; dia da semana por `Date.UTC(...).getUTCDay()` (research R3)
- [X] T007 [P] Extrair o título de `src/features/shell/TabTitleScreen.tsx` para `src/features/shell/PageTitle.tsx` (mesmo `pageTitle`, `testID="page-title"`, `FadeIn` 200 ms) e usar `PageTitle` em `TabTitleScreen` (que fica só para BOLETIM até a 004); testes atuais continuam passando
- [X] T008 Em `src/features/shell/AuthenticatedShell.tsx`: estado `{ rm, dia } | null`, dia efetivo por `diaEfetivo` com o aluno de `useSelectedStudent`; na aba `agenda` renderiza `src/features/agenda/AgendaScreen.tsx` (por ora só `PageTitle` "AGENDA" a `titleTop` do cabeçalho) com `aluno`, `dia` e `onChangeDia` (research R4, FR-001, FR-012)

**Checkpoint**: `yarn test` passa; app mostra AGENDA como antes.

---

## Fase 3: História de Usuário 1 - Ver as aulas de um dia (P1) 🎯 MVP

**Objetivo**: lista de aulas do dia escolhido.

**Teste independente**: com Rafael e dia 17/03, 6 aulas, a primeira "07:15 - 08:00" /
"Matemática I".

- [X] T009 [P] [US1] Testes de `LessonList` em `__tests__/LessonList.test.tsx`: aulas de Rafael em 17/03 na ordem dos dados, cada uma com horário e disciplina nos testIDs `agenda-lesson-<índice>`; contêiner `agenda-lessons` rolável (FR-002, FR-003, FR-009)
- [X] T010 [US1] Criar `src/features/agenda/LessonList.tsx`: `ScrollView` com `paddingTop` `screenPadding` e recuo `screenPadding` + `s`; por aula, linha com marcador (círculo vazado `lessonMarker`, contorno `hairline` branco, centrado na linha do horário), horário (`lessonTime`) a `markerGap` do marcador e disciplina (`lessonSubject`) a `xs` abaixo, alinhada ao horário; `s` entre aulas; bloco com `key` pelo dia e `FadeIn` 200 ms com `ReduceMotion.System` (research R1, R6, FR-010)
- [X] T011 [US1] Em `AgendaScreen.tsx`, abaixo do título, renderizar `LessonList` com `aulasDoDia(aluno.agenda, dia)` quando houver aulas (FR-002)

**Checkpoint**: com o dia 17 no estado, as aulas aparecem como no frame "Aulas - Lista de aulas".

---

## Fase 4: História de Usuário 2 - Navegar entre os dias (P1)

**Objetivo**: seletor com a lista dos dias.

**Teste independente**: abrir o seletor, escolher 18/03 e ver as aulas desse dia.

- [X] T012 [P] [US2] Testes de `DaySelector` em `__tests__/DaySelector.test.tsx`: mostra o dia formatado; tocar abre `agenda-day-list` com os 7 dias formatados e `expanded` verdadeiro; tocar `agenda-day-2025-03-18` chama `onChange('2025-03-18')` e fecha; tocar o seletor aberto fecha sem chamar `onChange` (FR-004, FR-005, FR-006)
- [X] T013 [P] [US2] Teste de fluxo em `__tests__/App.test.tsx`: Gustavo começa em "16 de março, domingo"; escolhe 17 e vê "Matemática I"; vai a BOLETIM e volta com "17 de março, segunda-feira" (FR-006, FR-012)
- [X] T014 [US2] Criar `src/features/agenda/DaySelector.tsx`: caixa `surface`, raio `s`, altura `selectorHeight`, margem horizontal `screenPadding`, a `m` do título; texto `selector` a `s` da esquerda; chevron `chevron-down.png` (`chevronWidth` × `chevronHeight`, sem `tintColor`: o recorte é opaco e já turquesa, research R2) a `s` da direita, girando 180° com `withTiming` 200 ms ao abrir; lista em painel absoluto a `dayListGap` abaixo, mesma largura, `zIndex` e `elevation` acima de `agenda-lessons` (Android), `surface`, raio `s`, padding vertical `xs`, linhas de `dayRowHeight` com texto `selector` a `s` da esquerda, `FadeIn`/`FadeOut` 200 ms; acessibilidade do contrato; testIDs `agenda-day-selector`, `agenda-day-list`, `agenda-day-<dia>` (research R1, R5, R6, FR-010)
- [X] T015 [US2] Em `AgendaScreen.tsx`, `DaySelector` entre o título e o conteúdo, com os dias da agenda do aluno, o dia efetivo e `onChangeDia` (FR-004 a FR-006)

**Checkpoint**: troca de dia em 2 toques (SC-002).

---

## Fase 5: História de Usuário 3 - Dia sem aulas (P2)

**Objetivo**: estado sem aulas do Figma.

**Teste independente**: 16/03 mostra a ilustração e "Sem aulas neste dia".

- [X] T016 [P] [US3] Testes de `EmptyDay` em `__tests__/EmptyDay.test.tsx` e no fluxo: `agenda-empty` com o texto exato "Sem aulas neste dia"; ilustração não acessível (FR-007)
- [X] T017 [US3] Criar `src/features/agenda/EmptyDay.tsx`: ilustração `empty-day.png` em `emptyIllustrationWidth` × `emptyIllustrationHeight`, centrada, a `emptyIllustrationTop` do seletor; texto `emptyDay` a `emptyTextTop` da ilustração; `FadeIn` 300 ms com `ReduceMotion.System` (research R1, R6)
- [X] T018 [US3] Em `AgendaScreen.tsx`, `EmptyDay` quando `aulasDoDia` vier vazio (FR-007)

**Checkpoint**: os três estados do Figma funcionam.

---

## Fase 6: Polimento e verificação

- [X] T019 Rodar `yarn tsc --noEmit`, `yarn lint` e `yarn test`; corrigir o que falhar
- [X] T020 Executar o roteiro de [quickstart.md](./quickstart.md) no simulador iPhone 17, com o usuário validando, incluindo o passo 11 (lista em até 300 ms, SC-004)
- [X] T021 Executar o mesmo roteiro no emulador Android (`yarn android --active-arch-only`) (validado pelo responsável no emulador Android API 37 em 2026-12-19)
- [X] T022 Comparar os três estados com `docs/figma/aulas.png`; obrigatório antes do merge: conferir valores de research R8 e P3, e trocar os recortes pelo export do Figma quando P1 chegar (feito em 2026-12-19 com os nós do Figma; ver research.md, "Conferência com o Figma")
- [X] T023 [P] Atualizar `README.md` (agenda) e a seção "Estado atual" do `CLAUDE.md`

---

## Dependências e ordem de execução

- Fase 1 → Fase 2 → histórias → Fase 6.
- US1, US2 e US3 dependem da Fase 2; T011, T015 e T018 editam `AgendaScreen.tsx` e vão em
  sequência.
- Dentro de cada história: testes antes da implementação.

## Exemplo paralelo: Fase 2

```text
T003 teste dos dados   | T005 teste das datas  | T007 PageTitle
T004 dados             | T006 datas            |
                 T008 casca (após T004, T006, T007)
```

## Estratégia de implementação

1. MVP: Fases 1 e 2, US1 e US2. Validar no simulador: seletor e aulas.
2. US3 (sem aulas).
3. Fase 6 com validação do usuário em iOS e Android.
