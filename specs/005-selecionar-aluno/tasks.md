# Tasks: Seleção do aluno

**Entrada**: documentos de design em `specs/005-selecionar-aluno/`

**Pré-requisitos**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/student-select-ui.md](./contracts/student-select-ui.md),
[quickstart.md](./quickstart.md)

**Testes**: obrigatórios pela constitution V. Escrever o teste antes do código; cada teste deve
falhar antes.

**Organização**: por história de usuário (US1 e US3 P1; US2 P2).

**Regra de layout**: seguir o Figma (frame "Mudança de aluno") sem acrescentar nada visual.
Valores provisórios só os de P1 e P2; P3 decidida. Tamanhos do tema por `useTheme().sizes`.

## Formato: `[ID] [P?] [Story] Descrição`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US3)
- Commits: Conventional Commits citando a spec, ex.: `feat(aluno): ... [005-selecionar-aluno FR-004]`

---

## Fase 1: Setup

- [X] T001 [P] Gerar `src/assets/images/close.png` a partir do recorte 18 × 18 de `docs/figma/mudanca-aluno.png` (x 377–394, y 19–36): alfa = (pixel − `#000000`) / (`#29F4D5` − `#000000`) pela média dos canais, limitado a 0–1, cor `#29F4D5` (research R2)
- [X] T002 [P] Acrescentar ao tema em `src/theme/theme.ts`: variantes `closeLabel` (Bold 16 / 20, `primary`) e `selectTitle` (Regular 24 / 29, `textPrimary`, centro); sizes `closeIcon` 18; spacing `closeIconGap` 13, `closeInset` 20, `closeTop` 19, `selectTitleTop` 208, `titleToCards` 65, `cardTextInset` 16 (research R1)

## Fase 2: Fundação

- [X] T003 [P] Teste de `nomeCompleto` e `linhaAluno` em `__tests__/student-format.test.ts` ("RAFAEL DA SILVA", "7EF - RM 12567 - Matutino", com dados de `test/fixtures.ts`)
- [X] T004 [P] Implementar `src/features/student/format.ts` (`nomeCompleto`, `linhaAluno`) e usar `linhaAluno` em `src/features/shell/Header.tsx`
- [X] T005 Teste da carga em `__tests__/selectedStudent.test.ts` (`estadoInicial` e reducer): 2 alunos sem lembrado → `escolhendo`; 1 aluno → `ready` com ele; lembrado → `ready` com ele; `select` em `escolhendo` → `ready` e grava (data-model)
- [X] T006 Implementar o estado `escolhendo` em `src/features/student/SelectedStudentContext.tsx` e remover `selecaoInicial` provisória (research R4); ajustar testes da 002 que dependiam dela

## Fase 3: US1 - Escolher o aluno (P1) 🎯 MVP

**Teste independente**: Gustavo vê os dois cartões; escolher Joana mostra "JOANA" e "2EM - RM 12568 - Matutino".

- [X] T007 [P] [US1] Teste de componente em `__tests__/StudentSelectScreen.test.tsx`: título exato em 2 linhas, um cartão por aluno com nome e linha, destaque (`selected`) só no `selecionadoRm`, toque chama `onEscolher` (FR-001 a FR-003, SC-001)
- [X] T008 [US1] Implementar `src/features/student/StudentSelectScreen.tsx` conforme o contrato: fundo `background`, título a `selectTitleTop`, cartões `card` com altura `trimesterHeight`, raio `card`, recuo `cardTextInset`, borda `hairline` `primary` no selecionado, nome `lessonSubject`, linha `selector`, `s` entre cartões e entre as linhas; animações de R6 com `ReduceMotion.System` (FR-001 a FR-003, FR-010, FR-011)

## Fase 4: US3 - Seleção após o login (P1)

**Teste independente**: Gustavo sem lembrado entra e vê a seleção sem "FECHAR"; escolher Rafael abre a agenda; Adelaide vai direto à agenda.

- [X] T009 [P] [US3] Teste em `__tests__/StudentSelectScreen.test.tsx`: modo `apos-login` sem `student-select-close` e sem cartão `selected` (FR-012)
- [X] T010 [US3] Teste de fluxo em `__tests__/App.test.tsx`: Gustavo entra → `student-select` sem cabeçalho e rodapé; escolhe Rafael → agenda de Rafael; Adelaide → agenda de Bianca sem seleção; voltar do Android (mock de `BackHandler`) na seleção → login e sessão apagada (FR-007 a FR-009, FR-013)
- [X] T011 [US3] Em `src/features/shell/AuthenticatedShell.tsx`, com estado `escolhendo`, renderizar só `StudentSelectScreen` modo `apos-login`; escolha chama `select`; `BackHandler` chama `signOut` (research R3, R5)

## Fase 5: US2 - Trocar e fechar (P2)

**Teste independente**: "TROCAR PERFIL" abre a tela com o selecionado destacado; "FECHAR" volta sem trocar; escolher outro troca.

- [X] T012 [P] [US2] Teste em `__tests__/StudentSelectScreen.test.tsx`: modo `trocar` mostra "FECHAR" com o X e chama `onFechar` (FR-001, FR-006)
- [X] T013 [US2] Teste de fluxo em `__tests__/App.test.tsx`: "TROCAR PERFIL" abre a tela com o atual destacado; "FECHAR" mantém aluno e aba; escolher Joana troca o cabeçalho e volta à mesma aba; agenda volta ao primeiro dia e boletim ao ano mais recente (FR-004 a FR-006, SC-002, SC-003)
- [X] T014 [US2] Em `src/features/shell/AuthenticatedShell.tsx`, abrir `StudentSelectScreen` modo `trocar` num `Modal` (`transparent`, `animationType="none"`, `statusBarTranslucent`, `onRequestClose` = fechar) pelo `onTrocarPerfil` do cabeçalho; fechar só depois do `FadeOut` (research R3, R6; FR-013)

## Fase 6: Polimento

- [X] T015 Rodar `yarn tsc --noEmit`, `yarn lint` e `yarn jest`; tudo passa
- [X] T016 Validar no iPhone 17 os passos 1–7, 10 e 11 do `quickstart.md`
- [X] T017 Validar no Android os passos 8 e 9 do `quickstart.md` (validado pelo responsável no emulador Android API 37 em 2026-12-19)
- [X] T018 Comparar com `docs/figma/mudanca-aluno.png` (P1 X, P2 fontes) (feito em 2026-12-19 com os nós do Figma; ver research.md, "Conferência com o Figma")
- [X] T019 Atualizar `README.md` (tela de seleção) e `CLAUDE.md` (estado atual)

## Dependências

Fase 1 → Fase 2 → US1 → US3 e US2 (US3 e US2 mexem no mesmo `AuthenticatedShell.tsx`: em série).

## Estratégia

MVP: Fases 1–2, US1 e US3. Depois US2 e polimento.
