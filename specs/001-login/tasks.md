# Tasks: Login do responsável

**Entrada**: documentos de design em `specs/001-login/`

**Pré-requisitos**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Testes**: obrigatórios pela constitution V (Jest para regras; Testing Library para a tela).
Escrever o teste antes ou junto da implementação; cada teste deve falhar antes do código.

**Organização**: por história de usuário da spec (US1 e US2 P1, US3 P2).

## Formato: `[ID] [P?] [Story] Descrição`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1, US2, US3)
- Commits: Conventional Commits citando a spec, ex.: `feat(login): ... [001-login FR-002]`

## Convenções de caminho

App RN único na raiz: código em `src/`, testes em `__tests__/`, config na raiz.

---

## Fase 1: Setup (infraestrutura compartilhada)

**Objetivo**: dependências, fonte, assets e config de build e teste.

- [X] T001 Instalar dependências de runtime com `yarn add @shopify/restyle@2.4.5 react-native-reanimated@4.8.1 react-native-worklets@0.14 @react-native-async-storage/async-storage@3.2.1` e dev `yarn add -D @testing-library/react-native@14.1.1 test-renderer@^1` (confirmar o peer `test-renderer` exigido pela doc da Testing Library), atualizando `package.json` e `yarn.lock`
- [X] T002 Adicionar `react-native-worklets/plugin` como último plugin em `babel.config.js`, conforme a doc oficial do Reanimated 4.8
- [X] T003 Configurar Jest em `jest.config.js` e criar `jest.setup.ts` com o mock oficial do AsyncStorage (`@react-native-async-storage/async-storage/jest/async-storage-mock`) e o setup de teste oficial do Reanimated (`setUpTests()`), registrando o setup em `setupFilesAfterEnv` conforme a doc
- [X] T004 [P] Baixar Montserrat Regular e Medium (TTF, SIL OFL, Google Fonts) para `src/assets/fonts/Montserrat-Regular.ttf` e `src/assets/fonts/Montserrat-Medium.ttf`; criar `react-native.config.js` com `assets: ['./src/assets/fonts']`; rodar `npx react-native-asset` e conferir a cópia em `android/app/src/main/assets/fonts/` e o `UIAppFonts` em `ios/FiapSchool/Info.plist`
- [X] T005 [P] Salvar o logo do Figma (node 3:1197, `https://www.figma.com/api/mcp/asset/90a38a28-b96e-44a6-adff-3894b7000241/662f1c423129c39b.png`, PNG 250×40) em `src/assets/images/logo.png` com `curl -L`; se o link tiver expirado, exportar de novo pelo Figma MCP (`get_design_context` no node 3:1216)
- [X] T006 Rodar `npx react-native spm update`, depois `yarn ios` e `yarn android` com o app do template, confirmando que Reanimated, Worklets e AsyncStorage compilam via SPM e Gradle (research R4). Se falhar, parar e registrar ADR antes de seguir
- [X] T007 [P] Escrever `docs/adr/0001-destino-provisorio-pos-login.md` (contexto, decisão D1 aprovada em 2026-12-17, consequências: removida quando 002/003 entrarem)

**Checkpoint**: app do template roda em iOS e Android com as libs novas; `yarn test` roda.

---

## Fase 2: Fundação (bloqueia todas as histórias)

**Objetivo**: tema, primitivas, dados, CPF e estado de autenticação.

- [X] T008 Criar tema Restyle em `src/theme/theme.ts` com os tokens do research R1: cores `background #000000`, `primary #29F4D5`, `textPrimary #FFFFFF`, `textOnPrimary #000000`, `textDisabled #777777`, `lineInactive #525252`; espaçamentos só do Figma (`m 32`, `l 40`, `xl 48`, `logoTop 100`); tamanhos do Figma num objeto `sizes` do tema (`fieldHeight 96`, `buttonHeight 60`, `logoWidth 306`, `logoHeight 49`, `hairline 1`), sem números de estilo fora de `src/theme/theme.ts`; variantes de texto `label` (Montserrat-Regular 20), `inputValue` (Montserrat-Regular 32), `button` (Montserrat-Medium 20), `feedback` (Montserrat-Medium 16, centralizado); exportar o tipo `Theme`
- [X] T009 [P] Criar primitivas `src/components/Box.ts` e `src/components/Text.ts` com `createBox<Theme>()` e `createText<Theme>()`
- [X] T010 [P] Teste unitário `__tests__/cpf.test.ts`: `onlyDigits` descarta não dígitos e corta em 11; `formatCpf` aplica a máscara progressiva (`969` → `969`, `9692` → `969.2`, 11 dígitos → `969.294.560-04`); `isValidCpf` aceita os CPFs do JSON e rejeita `11111111111`, DV errado e menos de 11 dígitos (FR-002, FR-014)
- [X] T011 [P] Implementar `src/features/auth/domain/cpf.ts` (`onlyDigits`, `formatCpf`, `isValidCpf`) conforme `contracts/auth-service.md` até T010 passar
- [X] T012 [P] Implementar `src/features/auth/data/responsaveis.ts`: importar `docs/responsaveis.json`, validar cada item com um type guard escrito no projeto (campos de `data-model.md`), expor `findByCpf(digits)`, `findById(id)` e `toPublico(r)` (sem `senha`, com `quantidadeAlunos`); item inválido lança erro de inicialização
- [X] T013 [P] Teste unitário `__tests__/authReducer.test.ts`: transições `restoring → signedOut` (`RESTORED null`), `restoring → signedIn` (`RESTORED r`), `signedOut → signedIn` (`SIGNED_IN`), `signedIn → signedOut` (`SIGNED_OUT`)
- [X] T014 Implementar `src/features/auth/state/AuthContext.tsx`: reducer exportado (`authReducer`), `AuthProvider` com `useReducer` começando em `restoring`, hook `useAuth()` com `state`, `signIn(responsavel)` e `signOut()` (as duas últimas recebem a persistência na US1/US3), até T013 passar
- [X] T015 Substituir o template em `App.tsx`: `SafeAreaProvider` + `ThemeProvider` (Restyle) + `AuthProvider`; `StatusBar` clara; renderizar fundo `background` vazio em `restoring`, `LoginScreen` em `signedOut` e `AuthenticatedPlaceholderScreen` em `signedIn` (as telas chegam na US1; usar stubs vazios até lá); remover `@react-native/new-app-screen` de `package.json`

**Checkpoint**: app abre numa tela preta com o tema carregado; `yarn tsc --noEmit` passa.

---

## Fase 3: História de Usuário 1 - Entrar com CPF e senha (P1) 🎯 MVP

**Objetivo**: login com máscara, senha em asteriscos, botão com estados, carregamento de ~1 s,
teclado e chegada à tela provisória.

**Teste independente**: CPF `969.294.560-04` + senha do Gustavo, tocar "FAZER LOGIN" (ou
"entrar" no teclado) mostra o carregamento e depois a tela provisória.

### Testes da US1

- [X] T016 [P] [US1] Teste `__tests__/authenticate.test.ts` (com fake timers): credenciais do Gustavo e da Adelaide resolvem `ok: true` com `ResponsavelPublico` sem `senha` após 1000 ms; nada resolve antes de 1000 ms (FR-001, FR-005)
- [X] T017 [P] [US1] Teste `__tests__/LoginScreen.test.tsx` (US1): digitar `96929456004a` em `login-cpf` mostra `969.294.560-04`; botão `login-submit` desabilitado só com CPF; senha `123456` aparece como `******` e não como texto; botão habilita com CPF de 11 dígitos e senha; ao completar 11 dígitos o foco vai para `login-senha`; tocar duas vezes durante o carregamento chama `authenticate` uma vez; `onSubmitEditing` da senha inicia o login quando habilitado e não faz nada quando desabilitado; sucesso chama `signIn`; não há textos de recuperação ou cadastro (FR-002 a FR-005, FR-007, FR-011, FR-015)

### Implementação da US1

- [X] T018 [US1] Implementar `src/features/auth/domain/authenticate.ts`: constante `SIMULATED_DELAY_MS = 1000`; `authenticate(cpfDigits, senha)` espera o atraso, valida DV com `isValidCpf`, busca por CPF, compara senha e retorna `AuthResult` de `contracts/auth-service.md`; nenhum log de CPF/senha; até T016 passar
- [X] T019 [P] [US1] Implementar `src/components/UnderlineField.tsx`: rótulo centralizado (`label`), `TextInput` centralizado (`inputValue`, cor `textPrimary`), linha com altura `sizes.hairline`, largura do campo e cor animada de `lineInactive` para `textPrimary` quando há valor (Reanimated `interpolateColor`, `withTiming` 200 ms com `reduceMotion: ReduceMotion.System`); altura `sizes.fieldHeight`; prop `masked` que deixa o texto do input transparente com `caretHidden` e sobrepõe um `Text` com `'*'.repeat(valor.length)` (research R9b); repassar `ref`, `testID`, `accessibilityLabel`, `keyboardType`, `returnKeyType`, `onSubmitEditing` e props de teclado
- [X] T020 [P] [US1] Implementar `src/components/PrimaryButton.tsx`: altura `sizes.buttonHeight`, largura total, fundo `primary`; texto `button` com cor animada `textDisabled` ↔ `textOnPrimary` (`withTiming` 200 ms, `reduceMotion: ReduceMotion.System`) conforme `disabled`; `loading` esconde o texto com fade de 150 ms (mesma regra de `reduceMotion`) e mantém o fundo (Figma 3:1232; visual final pendente, R2); sem ação quando `disabled` ou `loading`; `accessibilityRole="button"` e `accessibilityState={{ disabled, busy: loading }}`
- [X] T021 [P] [US1] Implementar `src/features/provisional/AuthenticatedPlaceholderScreen.tsx` (D1, ADR 0001): fundo `background`, texto com `primeiroNome sobrenome` do responsável e botão provisório "SAIR" que chama `signOut()` do `useAuth()`
- [X] T022 [US1] Implementar `src/features/auth/screens/LoginScreen.tsx` conforme `contracts/login-screen-ui.md`: `KeyboardAvoidingView` (`padding` no iOS, `height` no Android) com logo (`src/assets/images/logo.png`, `sizes.logoWidth`×`sizes.logoHeight`, topo `logoTop`), campo CPF (`number-pad`, `returnKeyType="next"`, máscara via `onlyDigits`/`formatCpf`, foco para a senha ao completar 11 dígitos), campo senha (`masked`, `autoCorrect={false}`, `autoCapitalize="none"`, `spellCheck={false}`, `keyboardType="visible-password"` no Android, `textContentType="password"` no iOS, `returnKeyType="go"`, `onSubmitEditing` = handler do botão), intervalo `l` entre campos, margem lateral `xl`, todos os valores vindos do tema, e `PrimaryButton` "FAZER LOGIN" no fim, acima da área segura; estado `idle | loading | error` e `podeEnviar` de `data-model.md`; ref de envio em andamento para bloquear toque duplo; no sucesso, limpar a senha e chamar `signIn`; testIDs `login-cpf`, `login-senha`, `login-submit`; até T017 passar
- [X] T023 [US1] Animação de entrada em `src/features/auth/screens/LoginScreen.tsx`: logo, CPF, senha e botão com `FadeInDown.duration(300).delay(i * 60)` e `reduceMotion(ReduceMotion.System)` (FR-012, research R10)
- [X] T024 [US1] Ligar `LoginScreen` e `AuthenticatedPlaceholderScreen` em `App.tsx`, removendo os stubs de T015

**Checkpoint**: no simulador e no emulador, login do Gustavo e da Adelaide chega à tela
provisória; quickstart passos 1–4 e 9.

---

## Fase 4: História de Usuário 2 - Credenciais inválidas (P1)

**Objetivo**: mensagem de erro exata, genérica, que some ao editar.

**Teste independente**: senha errada mostra "Usuário ou senha inválida. Pode tentar
novamente?" e mantém a tela de login.

### Testes da US2

- [X] T025 [P] [US2] Acrescentar em `__tests__/authenticate.test.ts`: senha errada, CPF válido inexistente e CPF com DV inválido (`11111111111`) resolvem `{ ok: false, reason: 'invalid_credentials' }` após 1000 ms (FR-006, FR-014)
- [X] T026 [P] [US2] Acrescentar em `__tests__/LoginScreen.test.tsx`: após falha, `login-error` mostra exatamente "Usuário ou senha inválida." e "Pode tentar novamente?", `signIn` não é chamado, botão volta a habilitar; editar CPF ou senha remove `login-error` (FR-006, FR-008)

### Implementação da US2

- [X] T027 [US2] Em `src/features/auth/screens/LoginScreen.tsx`: no resultado `invalid_credentials`, ir para `error` e exibir a mensagem (`testID="login-error"`, variante `feedback`, cor `primary`, duas linhas como no Figma, espaçamento `m` abaixo da linha da senha) com `FadeIn`/`FadeOut` de 200 ms e `reduceMotion(ReduceMotion.System)`; editar qualquer campo volta a `idle`; `accessibilityLiveRegion="polite"` e `AccessibilityInfo.announceForAccessibility` no iOS; até T025 e T026 passarem

**Checkpoint**: quickstart passos 5–8.

---

## Fase 5: História de Usuário 3 - Manter o acesso ao reabrir o app (P2)

**Objetivo**: sessão persistida só com o id; restaurada na abertura; "SAIR" provisório a apaga.

**Teste independente**: entrar, fechar o app por completo e reabrir leva direto à tela
provisória.

### Testes da US3

- [X] T028 [P] [US3] Teste `__tests__/sessionStorage.test.ts` com o mock do AsyncStorage: `saveSession(1)` grava `@fiap-school/session` = `{"responsavelId":1}` e nada mais; `restoreSession` devolve o responsável público; valor malformado, id inexistente (ex.: 999) e chave ausente devolvem `null` e apagam a chave; `clearSession` remove a chave (FR-009, FR-010)
- [X] T029 [P] [US3] Teste em `__tests__/App.test.tsx`: com sessão salva válida, o app renderiza a tela provisória sem mostrar o login; sem sessão, mostra o login; "SAIR" volta ao login e apaga a sessão (FR-009). Substitui o teste do template em `__tests__/App.test.tsx`

### Implementação da US3

- [X] T030 [US3] Implementar `src/features/auth/session/sessionStorage.ts` (`saveSession`, `restoreSession`, `clearSession`) conforme `contracts/auth-service.md`, usando `findById` e `toPublico`; até T028 passar
- [X] T031 [US3] Em `src/features/auth/state/AuthContext.tsx`: ao montar, chamar `restoreSession` e despachar `RESTORED`; `signIn` grava `saveSession(id)` antes de `SIGNED_IN`; `signOut` chama `clearSession` antes de `SIGNED_OUT`; até T029 passar

**Checkpoint**: quickstart passos 10 e 11.

---

## Fase 6: Polimento e verificação

- [X] T032 Rodar `yarn tsc --noEmit`, `yarn lint` e `yarn test` sem erros nem avisos; corrigir o que aparecer (constitution V)
- [ ] T033 Executar o roteiro completo de `specs/001-login/quickstart.md` no simulador iOS e no emulador Android, incluindo o passo 13 (tela pronta para digitação em até 1 s, SC-004); se o botão não subir com o teclado no Android (research R9), parar e registrar ADR para `react-native-keyboard-controller` antes de mudar
- [ ] T034 Comparar os 5 estados lado a lado com os frames do Figma (2:6, 3:1216, 3:1246, 3:1232, 3:1262) via `get_screenshot`, anotando diferenças e corrigindo as que estão no escopo (FR-013, SC-005)
- [X] T035 [P] Atualizar `README.md`: instalação, execução em iOS e Android, dependências e motivo de cada uma (research R3), link para ADR 0001 e o processo SDD (constitution, seção Fluxo)
- [ ] T036 Atualizar a seção "Estado atual" de `CLAUDE.md` com o login implementado e as pendências restantes

---

## Fase 7: Extra - Visualizar senha (FR-016, ADR 0002)

- [X] T037 [US1] Teste em `__tests__/LoginScreen.test.tsx`: senha começa como asteriscos; tocar em `login-senha-toggle` mostra o texto e muda o rótulo para "Ocultar senha"; tocar de novo volta aos asteriscos (FR-016)
- [X] T038 [P] [US1] Criar `src/components/EyeIcon.tsx`: olho desenhado com `View` (contorno elíptico + pupila; traço diagonal quando oculto), tamanho `sizes.icon` (24) e cores do tema; adicionar `icon: 24` e `touchTarget: 44` a `sizes` em `src/theme/theme.ts`
- [X] T039 [US1] Em `src/components/UnderlineField.tsx`: prop opcional `trailing` posicionada à direita do valor, sem deslocar o texto centralizado; em `src/features/auth/screens/LoginScreen.tsx`: estado `senhaVisivel` (inicial `false`), `masked={!senhaVisivel}` e botão `login-senha-toggle` com `EyeIcon`, até T037 passar

---

## Dependências e ordem de execução

### Fases

- **Setup (1)**: sem dependências. T006 depende de T001–T002.
- **Fundação (2)**: depende do Setup; bloqueia as histórias.
- **US1 (3)**: depende da Fundação.
- **US2 (4)**: depende de T018 e T022 da US1 (mesmo `authenticate.ts` e mesma tela).
- **US3 (5)**: depende da Fundação e de T021 (tela provisória com "SAIR"); independe da US2.
- **Polimento (6)**: depende das histórias desejadas.

### Dentro de cada história

Teste primeiro (falhando) → domínio/dados → componentes → tela → integração no `App.tsx`.

### Paralelismo

- Setup: T004, T005 e T007 juntos.
- Fundação: T009, T010, T011, T012 e T013 juntos (T011 depois de T010 no fluxo TDD).
- US1: T016 e T017 juntos; depois T019, T020 e T021 juntos.
- US2: T025 e T026 juntos.
- US3: T028 e T029 juntos; US3 pode correr em paralelo com a US2.

## Exemplo paralelo: US1

```text
Juntos: T016 (__tests__/authenticate.test.ts) e T017 (__tests__/LoginScreen.test.tsx)
Juntos: T019 (UnderlineField.tsx), T020 (PrimaryButton.tsx), T021 (AuthenticatedPlaceholderScreen.tsx)
Depois: T022 → T023 → T024
```

## Estratégia de implementação

1. **MVP**: Setup + Fundação + US1. Parar e validar no aparelho (quickstart 1–4 e 9).
2. **+ US2**: erros. Validar (quickstart 5–8).
3. **+ US3**: sessão. Validar (quickstart 10–11).
4. **Polimento**: gates, comparação com o Figma, README.

Commits por task ou grupo lógico, citando a spec (ex.: `feat(login): máscara de CPF [001-login FR-002]`).
