# Pesquisa (Fase 0): Login do responsável

**Feature**: [spec.md](./spec.md) | **Plano**: [plan.md](./plan.md) | **Data**: 2026-12-17

Cada item: Decisão, Justificativa, Alternativas consideradas.

## R1. Tokens visuais do Figma (página "Login")

Extraídos via Figma MCP (`get_design_context` dos frames 3:1216, 3:1262 e do botão 3:1215).
O arquivo não define variáveis (`get_variable_defs` vazio); os valores abaixo vêm das camadas.

| Token | Valor | Uso no Figma |
|---|---|---|
| cor `background` | `#000000` | fundo da tela |
| cor `primary` | `#29F4D5` | fundo do botão, texto do erro |
| cor `textPrimary` | `#FFFFFF` | rótulos, valores digitados, linha de campo preenchido |
| cor `textOnPrimary` | `#000000` | "FAZER LOGIN" habilitado |
| cor `textDisabled` | `#777777` | "FAZER LOGIN" desabilitado |
| cor `lineInactive` | `#525252` | linha de campo vazio |
| fonte | Montserrat Regular (400) e Medium (500) | todos os textos |
| `label` | Montserrat Regular 20 | "CPF", "SENHA" |
| `inputValue` | Montserrat Regular 32 | valor do CPF e asteriscos da senha |
| `button` | Montserrat Medium 20 | "FAZER LOGIN" |
| `feedback` | Montserrat Medium 16, centralizado, 2 linhas | mensagem de erro |
| layout | frame 414×736; logo 306×49 no topo y=100; campos 318 de largura, margem lateral 48, altura 96, intervalo 40; botão 60 de altura, largura total, preso ao rodapé; erro 32 abaixo da linha da senha | |

- **Decisão**: tema Restyle com esses tokens (cores, variantes de texto). Espaçamentos só com os
  valores que o Figma usa: 32, 40, 48 e 100 (topo do logo).
- **Justificativa**: constitution III proíbe valores literais em componentes.
- **Alternativas**: `StyleSheet` com constantes (rejeitada: `@shopify/restyle` é exigido).

Observações do Figma:
- A linha do campo fica `#525252` vazia e branca preenchida (frames 1 e 2).
- O botão desabilitado mantém o fundo `#29F4D5` e muda apenas o texto para `#777777`.
- O frame "Login - carregando" (3:1232) tem o botão sem texto e sem indicador.
- O campo é centralizado: rótulo em cima, valor centralizado, linha embaixo.
- O logo do Figma é um PNG de 250×40 exibido em 306×49. Ele ficará sem nitidez em telas 2x e 3x.
  Decisão (2026-12-17): usar o asset atual por enquanto; trocar por @2x/@3x quando houver export.

## R2. Visual do estado "carregando" (pendente)

- **Decisão**: implementar como o Figma (botão sem texto, fundo `#29F4D5`), isolado em uma
  prop `loading` do botão, para trocar depois sem afetar o resto.
- **Justificativa**: a decisão sobre o indicador foi adiada pelo responsável do projeto (spec,
  Clarifications). O Figma é a base principal até a decisão.
- **Alternativas**: `ActivityIndicator` (aguarda decisão).

## R3. Dependências novas

| Pacote | Versão | Motivo (spec) |
|---|---|---|
| `@shopify/restyle` | 2.4.5 | tema e tokens (constitution II e III; FR-013) |
| `react-native-reanimated` | 4.8.1 | animações na UI thread (constitution IV; FR-012) |
| `react-native-worklets` | 0.14.x | peer obrigatório do Reanimated 4 |
| `@react-native-async-storage/async-storage` | 3.2.1 | sessão persistida (FR-009) |
| `@testing-library/react-native` (dev) | 14.1.1 | testes de componente (constitution V) |

Já presente: `react-native-safe-area-context` (área segura do botão no rodapé).

Documentação oficial seguida (constitution II):
- Restyle 2.x: https://github.com/Shopify/restyle (README: instalação, `createTheme`, `createBox`, `createText`)
- Reanimated 4: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started
  e testes: https://docs.swmansion.com/react-native-reanimated/docs/guides/testing
- Worklets: https://docs.swmansion.com/react-native-worklets/docs/
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/ (instalação e mock do Jest)
- Testing Library RN: https://callstack.github.io/react-native-testing-library/
- Jest `setupFilesAfterEnv`: https://jestjs.io/docs/configuration

- **Decisão**: instalar com `yarn add`, seguindo a doc oficial de cada pacote para a versão
  citada. Reanimated 4: plugin `react-native-worklets/plugin` no `babel.config.js`.
- **Justificativa**: peers compatíveis com RN 0.89 (conferido com `npm view`: Reanimated
  `react-native: 0.87-0.89`, Worklets `0.14.x`).
- **Alternativas**: `Animated` do RN (rejeitada pela constitution IV); navegação
  (`@react-navigation/*`) não entra nesta feature: o login só troca entre "sem sessão" e
  "com sessão" (ver R6). A navegação entra na feature 002.

## R4. Suporte a Swift Package Manager no iOS

- **Doc**: `README.md` gerado pelo `init` do RN 0.89 (seção iOS / Swift Package Manager).
- **Decisão**: confiar no autolinking SPM do RN 0.89 (`ios/ReactNativeSPM/Scripts/sync-autolinking.sh`
  gera `build/generated/autolinking/Package.swift` a cada build). Após instalar, rodar
  `npx react-native spm update` e buildar no simulador.
- **Justificativa**: README do template e constitution II.
- **Risco**: Reanimated/Worklets e AsyncStorage precisam compilar pelo autolinking SPM. Se algum
  falhar, a pendência vira decisão registrada aqui (opções: versão anterior compatível ou CocoaPods só para o pacote),
  antes de seguir.

## R5. Fonte Montserrat

- **Decisão**: baixar Montserrat Regular e Medium (TTF, licença SIL OFL, Google Fonts) para
  `src/assets/fonts/`. Declarar em `react-native.config.js` (`assets`) e linkar com
  `npx react-native-asset` (ferramenta, não dependência; https://github.com/unimonkiez/react-native-asset). O comando copia para
  `android/app/src/main/assets/fonts` e adiciona ao target iOS e ao `UIAppFonts` do `Info.plist`.
- **Justificativa**: o Figma usa Montserrat; nomes de família iguais nas duas plataformas
  evitam lógica por plataforma no tema.
- **Alternativas**: `expo-font` (rejeitada: dependência extra, projeto não é Expo).

## R6. Destino após o login (D1, aprovado em 2026-12-17)

As telas de destino ainda não existem: aulas (003), seleção de aluno (005) e cabeçalho/rodapé
com "SAIR" (002).

- **Decisão**: tela provisória, fundo do tema, mostrando o nome do
  responsável e um botão provisório "SAIR" que encerra a sessão. Ela some quando a 002/003
  entrar.
- **Consequências**: FR-007, FR-009 e SC-003 cumpridos de forma provisória; a tela não segue
  frame do Figma (não existe um). **Substituída em 2026-12-19** pela casca da 002
  (`specs/002-cabecalho-rodape/research.md` R11); a pasta `src/features/provisional/` saiu.
- **Justificativa**: permite validar FR-007 (chegar à tela provisória) e FR-009 (reabrir
  sem pedir login) no aparelho, e sair para testar de novo sem reinstalar o app.
- **Alternativas**: implementar 003 junto (maior escopo, atrasa a validação); sem "SAIR"
  (obriga apagar dados do app a cada teste).

## R7. Sessão persistida

- **Decisão**: chave `@fiap-school/session` no AsyncStorage com `{ "responsavelId": number }`.
  Na abertura: ler, validar o formato, conferir se o id existe nos dados; se não existir ou
  estiver inválido, apagar e mostrar o login.
- **Justificativa**: constitution VI (só o identificador mínimo; sem senha). O id não é
  segredo, então armazenamento seguro (Keychain/Keystore) não traz ganho que justifique
  dependência (constitution VII).
- **Alternativas**: `react-native-keychain` (rejeitada: sem dado sensível a proteger); guardar
  o CPF (rejeitada: dado pessoal desnecessário).

## R8. Fonte de dados e atraso simulado

- **Decisão**: importar `docs/responsaveis.json` pelo Metro, validar na fronteira com um type
  guard escrito no projeto, e expor `authenticate(cpfDigits, senha)` assíncrono com atraso de
  1000 ms (constante única na camada de dados). Comparar CPF só por dígitos.
- **Justificativa**: FR-001, FR-005 (Clarifications), FR-014, constitution VI (validar na
  fronteira) e VII (sem `zod`).
- **Alternativas**: copiar o JSON para `src/` (rejeitada: duas fontes da verdade).

## R9. Teclado (FR-015)

- **Decisão**: `KeyboardAvoidingView` do RN envolvendo o conteúdo, com o botão no fim do
  layout; `behavior="padding"` no iOS e `"height"` no Android. CPF com `keyboardType="number-pad"`
  e `returnKeyType="next"`; senha com `secureTextEntry`, `returnKeyType="go"` e `onSubmitEditing`
  chamando o mesmo handler do botão (sem efeito se desabilitado).
- **Justificativa**: sem dependência nova; API oficial do RN
  (https://reactnative.dev/docs/keyboardavoidingview, https://reactnative.dev/docs/textinput).
- **Risco**: no Android com edge-to-edge (padrão do RN 0.89) o redimensionamento pode não
  ocorrer. Validar no emulador; se falhar, decisão registrada aqui para `react-native-keyboard-controller`.
- **Observação**: o `number-pad` do iOS não tem tecla "próximo". No iOS, o "próximo" do CPF
  vai numa barra acima do teclado (`InputAccessoryView` do RN) ou o foco passa sozinho para a
  senha ao completar 11 dígitos. Decisão P3 (2026-12-17): o foco passa sozinho para a senha ao
  completar 11 dígitos, nas duas plataformas; no Android o "próximo" do teclado também funciona.

## R9b. Senha exibida com asteriscos (P4, aprovado em 2026-12-17)

- **Decisão**: exibir a senha como `*` (um por caractere), igual ao Figma. O `TextInput` real
  fica com texto transparente e `caretHidden`, e um `Text` sobreposto mostra os asteriscos
  centralizados. Sem `secureTextEntry`; para evitar sugestões e aprendizado do teclado:
  `autoCorrect={false}`, `autoCapitalize="none"`, `spellCheck={false}`,
  `keyboardType="visible-password"` no Android e `textContentType="password"` no iOS.
- **Justificativa**: o Figma mostra `*********`; os campos nativos mostram `•`.
- **Consequência**: o preenchimento automático de senha do sistema pode não funcionar.
  O valor nunca aparece em texto visível nem em log (constitution VI).
- **Alternativas**: `secureTextEntry` nativo (rejeitada: diverge do Figma).

Decisão do responsável (2026-12-20): manter os asteriscos do Figma, sem `secureTextEntry`. O risco
(serviços de acessibilidade e automação leem o valor digitado) fica registrado na seção 11 de
`docs/arquitetura.md`.

## R10. Animações (FR-012)

- **Decisão** (Reanimated 4, todas ≤ 400 ms; todo `withTiming` e toda animação de layout com
  `reduceMotion: ReduceMotion.System` explícito):
  - Entrada: logo, campos e botão com `FadeInDown` escalonado (300 ms, atraso de 60 ms entre itens).
  - Botão habilitado/desabilitado: cor do texto interpolada (200 ms).
  - Carregando: texto some com fade (150 ms).
  - Erro: `FadeIn` / `FadeOut` (200 ms).
  - Linha do campo: cor interpolada de `lineInactive` para `textPrimary` ao preencher (200 ms).
- **Justificativa**: constitution IV.

## R11. Testes

- **Decisão**: Jest (já presente) para `cpf` (máscara, dígitos, validação), `authenticate`,
  `session` (AsyncStorage com o mock oficial do pacote) e reducer de auth;
  `@testing-library/react-native` para `LoginScreen` (estados do botão, erro, teclado submit,
  bloqueio de toque duplo, restauração de sessão). Reanimated com o setup de teste oficial.
- **Justificativa**: constitution V.

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- Os 5 frames batem com o app: posições, fontes (Montserrat Regular 20/32, Medium 20 e 16), cores e linhas.
- O logo do Figma é um PNG de 250 × 40 ampliado para 306 × 49; o `logo.png` do app é o mesmo arquivo (SHA-256 igual). O leve borrado vem do próprio design.
- R2 decidida: o carregamento segue o Figma (botão sem texto e sem indicador), por instrução do responsável de seguir o design à risca.
