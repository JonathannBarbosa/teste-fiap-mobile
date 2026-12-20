# Tasks: Cabeçalho e rodapé das telas autenticadas

**Entrada**: documentos de design em `specs/002-cabecalho-rodape/`

**Pré-requisitos**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Testes**: obrigatórios pela constitution V (Jest para regras; Testing Library para
componentes e fluxo). Escrever o teste antes do código; cada teste deve falhar antes.

**Organização**: por história de usuário da spec (US1 e US2 P1; US3 e US4 P2).

## Formato: `[ID] [P?] [Story] Descrição`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US4)
- Commits: Conventional Commits citando a spec, ex.: `feat(shell): ... [002-cabecalho-rodape FR-005]`

## Convenções de caminho

App RN único na raiz: código em `src/`, testes em `__tests__/`, config na raiz.

---

## Fase 1: Setup (infraestrutura compartilhada)

**Objetivo**: fonte e ícones disponíveis nas duas plataformas.

- [X] T001 [P] Baixar `Montserrat-Bold.ttf` do repositório JulietaUla/Montserrat (mesma origem da 001) para `src/assets/fonts/Montserrat-Bold.ttf` e rodar `npx react-native-asset` (atualiza `ios/FiapSchool/Info.plist`, `ios/FiapSchool.xcodeproj/project.pbxproj`, `android/app/src/main/assets/fonts/` e os `link-assets-manifest.json`) (research R5)
- [X] T002 [P] Rasterizar, sem alterar o desenho, os SVGs do Figma já salvos em `docs/figma/icons/calendar.svg` e `docs/figma/icons/check-file.svg` (nó 3:180) com `npx --yes sharp-cli` rodado numa pasta temporária, para `src/assets/images/icon-agenda.png`, `icon-agenda@2x.png`, `icon-agenda@3x.png`, `icon-boletim.png`, `icon-boletim@2x.png`, `icon-boletim@3x.png` (24 pt de altura; ícone do calendário mantém a proporção 21,43 × 24), fundo transparente; a cor original não importa porque o `tintColor` pinta todo pixel opaco. Ferramenta de rasterização em pasta temporária, sem entrar no `package.json` (research R2, P1)
- [X] T003 Verificar que `yarn ios --simulator "iPhone 17"` compila com a fonte nova (sem mudança de dependência nativa nesta feature)

**Checkpoint**: fonte e PNGs no projeto; build iOS ok.

---

## Fase 2: Fundação (bloqueia todas as histórias)

**Objetivo**: tokens, dados do aluno, estado do aluno selecionado e a casca vazia no lugar da
tela provisória.

- [X] T004 Adicionar ao tema em `src/theme/theme.ts`, sem tocar nos tokens da 001: paleta `gray262` `#262626`; cor `tabBarBackground`; fonte `bold: 'Montserrat-Bold'`; espaçamentos `xxs` 4, `xs` 8, `tabIconTop` 11, `s` 16, `actionGap` 24, `titleTop` 64; tamanhos `actionsBarHeight` 48, `tabBarHeight` 64, `tabIcon` 24, `actionIcon` 10, `headerLogoWidth` 100, `headerLogoHeight` 16, `touchTarget` 44; variantes de texto `action` (Regular 12, branco), `greeting` (Regular 24, branco, centro), `greetingName` (Bold 24), `studentName` (Medium 16, branco, centro), `studentInfo` (Regular 16, branco, centro), `pageTitle` (Bold 20, `primary`, centro; provisório até P2, research R11), `tabLabel` (Bold 10, centro) (research R1)
- [X] T005 [P] Teste de `toPublico` com alunos em `__tests__/responsaveis.test.ts`: Gustavo devolve 2 alunos (Rafael 12567 7EF Matutino; Joana 12568 2EM Matutino), Adelaide 1 (Bianca 13752 1EF Tarde); nenhum objeto tem `cpf`, `senha`, `agenda` ou `boletim`
- [X] T006 Em `src/features/auth/data/responsaveis.ts`: tipo `AlunoPublico` (`rm`, `primeiroNome`, `sobrenome`, `turma`, `periodo`), validação dos alunos em `isResponsavel`, e `ResponsavelPublico.alunos: AlunoPublico[]` no lugar de `quantidadeAlunos`; ajustar usos de `quantidadeAlunos` em `src/` e `__tests__/` (data-model)
- [X] T007 [P] Testes de `selectedStudentStorage` em `__tests__/selectedStudentStorage.test.ts`: salvar grava só `{"responsavelId","rm"}` na chave `alunoSelecionado`; restaurar devolve o aluno válido; JSON quebrado, outro responsável ou `rm` fora da lista devolve `null` e apaga a chave; `clearSelectedStudent` apaga (contrato selected-student)
- [X] T008 Implementar `src/features/student/selectedStudentStorage.ts` com `saveSelectedStudent`, `restoreSelectedStudent` (nunca lança) e `clearSelectedStudent`, no mesmo banco `fiap-school` da sessão (research R4)
- [X] T009 [P] Testes de `selectedStudentReducer` e `selecaoInicial` em `__tests__/selectedStudent.test.ts`: `loading` → `ready` em `RESTORED`; `SELECTED` troca o aluno; `selecaoInicial` com 1 aluno devolve ele (FR-008), com 2 devolve o primeiro (FR-009 provisório), com 0 devolve `null` e o estado fica `ready` com `aluno: null`
- [X] T010 Implementar `src/features/student/SelectedStudentContext.tsx`: `selectedStudentReducer`, `selecaoInicial`, `SelectedStudentProvider` (restaura na montagem; sem lembrança válida usa `selecaoInicial` e salva), `useSelectedStudent` com `select` (salva e despacha) (contrato selected-student, FR-008, FR-009, FR-011)
- [X] T011 Em `src/features/auth/state/AuthContext.tsx`, `signOut` passa a chamar `clearSession` e `clearSelectedStudent` antes de `SIGNED_OUT`; atualizar `__tests__/authReducer.test.ts` ou criar caso em `__tests__/App.test.tsx` que confirma as duas chaves apagadas (FR-012)
- [X] T012 Criar `src/features/shell/AuthenticatedShell.tsx` (fundo preto, área segura superior preta, conteúdo flexível) e trocar em `App.tsx` o `AuthenticatedPlaceholderScreen` por `SelectedStudentProvider` + `AuthenticatedShell`; remover `src/features/provisional/` e os casos de placeholder em `__tests__/App.test.tsx` (research R9, FR-013)
- [X] T013 [P] Registrar as decisões provisórias da casca (navegação por estado, seleção provisória, valores provisórios de P2), hoje em `research.md` R11 (antes em `docs/adr/0002`, removida com a constitution 1.2.0), e atualizar `docs/adr/0001-destino-provisorio-pos-login.md`: status "substituída pela feature 002-cabecalho-rodape (2026-12-19)"

**Checkpoint**: `yarn tsc --noEmit` e `yarn jest` passam; após o login o app mostra a casca vazia.

---

## Fase 3: História de Usuário 1 - Saber quem está sendo acompanhado (P1) 🎯 MVP

**Objetivo**: cabeçalho com saudação e dados do aluno selecionado.

**Teste independente**: entrar como Gustavo mostra "Olá, GUSTAVO", "RAFAEL" e
"7EF - RM 12567 - Matutino"; como Adelaide, "Olá, ADELAIDE", "BIANCA" e
"1EF - RM 13752 - Tarde".

### Testes da US1

- [X] T014 [P] [US1] Testes de `Header` em `__tests__/Header.test.tsx` com `SelectedStudentProvider` e storage mockado: textos de Gustavo e de Adelaide em maiúsculas nos testIDs `header-greeting`, `header-student-name`, `header-student-info`; com lista de alunos vazia, a linha do aluno não existe; com primeiro nome longo, a saudação continua em uma linha (FR-001, FR-002, Casos de Borda)

### Implementação da US1

- [X] T015 [US1] Criar `src/features/shell/HeaderActions.tsx` com a barra "Ações": altura `actionsBarHeight`, logo `src/assets/images/logo.png` em `headerLogoWidth` × `headerLogoHeight` a `s` da esquerda e do topo; lado direito reservado para as ações (preenchido em US3 e US4) (research R1, FR-007)
- [X] T016 [US1] Criar `src/features/shell/Header.tsx`: `HeaderActions`; "Olá, " (`greeting`) + primeiro nome (`greetingName`) com `numberOfLines={1}` e `adjustsFontSizeToFit` a `s` abaixo da barra; nome do aluno (`studentName`) e linha "<turma> - RM <rm> - <período>" (`studentInfo`) com o espaçamento do Figma (R1); bloco do aluno com `key={rm}` e `entering={FadeIn.duration(300).reduceMotion(ReduceMotion.System)}` (FR-002, FR-010)
- [X] T017 [US1] Montar `Header` no topo de `src/features/shell/AuthenticatedShell.tsx` com `testID="shell-header"`, usando `useAuth` e `useSelectedStudent`

**Checkpoint**: Header aparece certo para os dois responsáveis; US1 testável sozinha.

---

## Fase 4: História de Usuário 2 - Alternar entre aulas e boletim (P1)

**Objetivo**: rodapé com AGENDA e BOLETIM, aba ativa destacada e título da tela.

**Teste independente**: tocar em BOLETIM mostra o título "BOLETIM" com a aba turquesa; tocar
em AGENDA volta.

### Testes da US2

- [X] T018 [P] [US2] Testes de `TabBar` em `__tests__/TabBar.test.tsx`: `tab-agenda` começa com `accessibilityState.selected` verdadeiro; tocar `tab-boletim` chama `onChange('boletim')`; tocar a aba ativa não chama `onChange` (FR-005, FR-006)
- [X] T019 [P] [US2] Teste de fluxo em `__tests__/App.test.tsx`: com sessão de Gustavo, `page-title` mostra "AGENDA"; após tocar `tab-boletim`, mostra "BOLETIM"; após `tab-agenda`, "AGENDA" (FR-013)

### Implementação da US2

- [X] T020 [US2] Criar `src/features/shell/TabBar.tsx`: fundo `tabBarBackground`, altura `tabBarHeight` mais o inset inferior; duas metades iguais; ícone `tabIcon` a `tabIconTop` do topo e rótulo `tabLabel` a `xxs` abaixo; cor turquesa (ativa) ou branca (inativa) por `interpolateColor` + `withTiming(200, reduceMotion: ReduceMotion.System)` no rótulo e no `tintColor` do ícone; `accessibilityRole="tab"`, `accessibilityState={{ selected }}`, rótulos "Agenda"/"Boletim"; testIDs `tab-agenda` e `tab-boletim` (FR-005, FR-006, FR-010, SC-004)
- [X] T021 [US2] Criar `src/features/shell/TabTitleScreen.tsx`: título "AGENDA" ou "BOLETIM" (`pageTitle`, `testID="page-title"`) a `titleTop` abaixo do cabeçalho, com `FadeIn.duration(200).reduceMotion(ReduceMotion.System)` e `key` pela aba (FR-013, FR-010)
- [X] T022 [US2] Em `src/features/shell/AuthenticatedShell.tsx`, estado `aba` (`'agenda' | 'boletim'`, inicial `'agenda'`), `TabTitleScreen` no meio e `TabBar` embaixo (research R3)

**Checkpoint**: troca de aba funciona e anima; US1 e US2 juntas formam o MVP.

---

## Fase 5: História de Usuário 3 - Trocar de aluno (P2)

**Objetivo**: "TROCAR PERFIL" só para quem tem mais de um aluno; sem ação até a 005.

**Teste independente**: Gustavo vê "TROCAR PERFIL"; Adelaide não vê.

### Testes da US3

- [X] T023 [P] [US3] Em `__tests__/Header.test.tsx`: `header-switch-profile` existe para Gustavo e não existe para Adelaide; tocar nele não muda a tela nem o aluno (FR-003, FR-009, SC-002)

### Implementação da US3

- [X] T024 [US3] Em `src/features/shell/HeaderActions.tsx`, botão "TROCAR PERFIL" (`action`, `accessibilityRole="button"`, `hitSlop` até `touchTarget`, `testID="header-switch-profile"`) à direita, só com `alunos.length > 1`; `onPress` vazio com comentário apontando a feature 005 (FR-003, FR-009)

**Checkpoint**: US3 testável com os dois responsáveis.

---

## Fase 6: História de Usuário 4 - Sair do app (P2)

**Objetivo**: "SAIR" no cabeçalho encerra a sessão.

**Teste independente**: tocar em SAIR leva ao login; reabrir o app mostra o login.

### Testes da US4

- [X] T025 [P] [US4] Em `__tests__/App.test.tsx`: tocar `header-sign-out` mostra o login, e as chaves `session` e `alunoSelecionado` ficam apagadas; nova montagem do `App` mostra o login (FR-004, FR-012, SC-003)
- [X] T026 [P] [US4] Em `__tests__/App.test.tsx`: com `session` e `alunoSelecionado` de Gustavo apontando para Joana (12568), a montagem mostra "JOANA" e "2EM - RM 12568 - Matutino" (FR-011)

### Implementação da US4

- [X] T027 [US4] Em `src/features/shell/HeaderActions.tsx`, botão "SAIR" (`action`, `accessibilityRole="button"`, `hitSlop` até `touchTarget`, `testID="header-sign-out"`) na borda direita a `s`, com `actionGap` de "TROCAR PERFIL" quando ele existir; `onPress` chama `signOut` sem aguardar no handler (padrão da 001). Ícone 10 × 10 ao lado só quando P2 entregar o SVG; até lá, só o texto (FR-004, research R7, research R11)

**Checkpoint**: todas as histórias funcionam juntas.

---

## Fase 7: Polimento e verificação

- [X] T028 Rodar `yarn tsc --noEmit`, `yarn lint` e `yarn jest`; corrigir o que falhar
- [X] T029 Executar o roteiro de [quickstart.md](./quickstart.md) no simulador iPhone 17, com o usuário validando, incluindo a medição de SC-004 (passo 11)
- [X] T030 Executar o mesmo roteiro no emulador Android (inclui inset inferior do rodapé com edge-to-edge)
- [X] T031 Comparar cabeçalho, título e rodapé com `docs/figma/aulas.png` e `docs/figma/boletim.png`; obrigatório antes do merge: conferir os valores provisórios da research R11 e, se P2 for resolvido, aplicar ícone de "SAIR" e estilo do título (feito em 2026-12-19 com os nós do Figma; ver research.md, "Conferência com o Figma")
- [X] T032 [P] Atualizar `README.md` (telas autenticadas, troca de aba, aluno lembrado) e a seção "Estado atual" do `CLAUDE.md`

---

## Dependências e ordem de execução

- Fase 1 → Fase 2 → histórias.
- US1 e US2 dependem só da Fase 2 e podem ser feitas em paralelo (arquivos diferentes, exceto
  T017 e T022 em `AuthenticatedShell.tsx`, que vão em sequência).
- US3 e US4 dependem de T015 (`HeaderActions.tsx`); T024 e T027 editam o mesmo arquivo, então
  vão em sequência.
- Dentro de cada história: testes antes da implementação.
- Fase 7 depois de todas as histórias.

## Exemplo paralelo: Fase 2

```text
T005 teste de toPublico       | T007 teste do storage      | T009 teste do reducer
T006 dados (após T005)        | T008 storage (após T007)   | T010 contexto (após T008, T009)
```

## Exemplo paralelo: US1 + US2

```text
T014 teste do Header          | T018 teste do TabBar
T015, T016 Header             | T020 TabBar, T021 título
T017 monta Header             → T022 monta abas
```

## Estratégia de implementação

1. MVP: Fases 1 e 2, US1 e US2. Validar no simulador: cabeçalho certo e troca de aba.
2. Depois US3 e US4 (ações do cabeçalho).
3. Fase 7 com validação do usuário em iOS e Android.
4. P2 (ícone de "SAIR" e estilo do título) entra quando o responsável do projeto entregar o
   SVG e a fonte; não bloqueia as outras tasks.
