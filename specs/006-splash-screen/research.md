# Pesquisa: Splash screen

**Feature**: 006-splash-screen | **Data**: 2026-12-19

## R1. Biblioteca

- **Decisão**: `react-native-bootsplash` 7.4.1 (aprovada no clarify).
- **Motivo**: tem `Package.swift` (funciona com o autolinking SPM do RN 0.89, `npx react-native spm
  update`), segue a política de versões do React Native, gera os assets nativos do iOS e do
  Android a partir de um logo e controla quando esconder (`hide`).
- **Alternativas**: LaunchScreen e tema do Android à mão (rejeitado no clarify).

## R2. Visual (frame "Capa")

- **Decisão**: fundo `#000000`, logo "FIAP" sem "SCHOOL", centralizado. Largura do logo
  provisória: 182 dp, a largura do "FIAP" no login (`docs/figma/login.png`, x 54–235).
- **Pendência P1**: export do logo "FIAP" da "Capa" em SVG (ou PNG 4x) para
  `docs/figma/logo-fiap.svg`. Até lá, recorte do "FIAP" do `docs/figma/login.png` (1x), que fica
  serrilhado em @2x/@3x. Pendência P2: tamanho exato do logo na "Capa".
- **Motivo**: constitution I; nenhum elemento novo.

## R3. Geração dos assets

- **Decisão**: `yarn react-native-bootsplash generate <logo> --platforms=android,ios
  --background=000000 --logo-width=182`. Gera o `BootSplash.storyboard` e as imagens do iOS, o
  tema `BootTheme` e as imagens do Android. Sem `--assets-output`: essas imagens servem a uma
  animação de saída em JS que o app não usa (pasta removida em 2026-12-20). Sem
  chave de licença (só logo, sem marca nem modo escuro).
- **Integração nativa**: `RNBootSplash.initWithStoryboard("BootSplash", rootView:)` no
  `customize` do `SceneDelegate.swift` (RN ≥ 0.88); `RNBootSplash.init(this, R.style.BootTheme)`
  no `onCreate` do `MainActivity.kt`; `UILaunchStoryboardName` = `BootSplash` no `Info.plist`.
  O `LaunchScreen.storyboard` padrão sai.

## R4. Quando esconder

- **Decisão**: em `App.tsx`, quando o `AuthContext` sai de `restoring` (sessão lida), chamar
  `BootSplash.hide({ fade })` uma vez. `fade` = `!AccessibilityInfo.isReduceMotionEnabled()`.
- **Motivo**: FR-003 a FR-005. O fade nativo da biblioteca dura cerca de 220 ms (≤ 400 ms).
  A tela preta de `restoring` continua por baixo, então não há tela branca (FR-002).
- **Alternativas**: `useHideAnimation` com Reanimated (rejeitado: animação extra que o Figma não
  pede).

## R5. Testes

- Mock do `react-native-bootsplash` no `jest.setup.ts` (documentação da biblioteca).
- `App.test.tsx`: `hide` chamado uma vez depois de ler a sessão, com `fade: true`; com "Reduzir
  movimento", `fade: false`.

## Referências

- https://github.com/zoontek/react-native-bootsplash (README da versão 7.4.1)

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- A "Capa" é um logo FIAP vetorial em #ED145B sobre fundo preto. Exportado em `docs/figma/logo-fiap-capa.svg` e usado no `react-native-bootsplash generate` (largura 182 mantida).
- Decisão do responsável (2026-12-20): manter a "Capa" do Figma (FIAP rosa, sem "SCHOOL"); não usar o logo FIAP SCHOOL do login na splash.
- Decisão do responsável (2026-12-20, revista): a splash usa o logo FIAP SCHOOL do login (`src/assets/images/logo.png`, PNG 250 × 40 do Figma) com a largura do login (306), no lugar da "Capa". Ampliado, fica levemente borrado, como no login.

## R6. Ícone do app (2026-12-20)

- **Decisão**: "FIAP" vem do vetor da "Capa" (`docs/figma/logo-fiap-capa.svg`), recolorido para o
  turquesa `#29F4D5`. A tarja "SCHOOL" foi redesenhada (rosa `#ED145B`, Montserrat Bold
  espaçada, texto preto), porque o logo FIAP SCHOOL do Figma só existe como PNG de 250 × 40.
- **Arquivos**: iOS com um `AppIcon.png` 1024 × 1024 universal (o Xcode gera os tamanhos);
  Android com ícone adaptativo (`mipmap-anydpi-v26`, fundo preto e logo na zona segura de 66 dp)
  e versões comum e redonda por densidade para Android antigo.
