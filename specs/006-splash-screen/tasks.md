# Tasks: Splash screen

**Entrada**: `specs/006-splash-screen/` | **Testes**: obrigatórios (constitution V).

- [X] T001 Instalar `react-native-bootsplash@7.4.1` (yarn) e rodar `npx react-native spm update`
- [X] T002 Gerar o logo-fonte: `docs/figma/logo-fiap.svg` quando exportado (P1); até lá, recorte do "FIAP" de `docs/figma/login.png` (frame 1, x 54–235, y 100–149) em `src/assets/bootsplash-source/logo-fiap.png` (removido em 2026-12-20: a splash usa o logo FIAP SCHOOL do login, `src/assets/images/logo.png`)
- [X] T003 Rodar `yarn react-native-bootsplash generate <logo> --platforms=android,ios --background=000000 --logo-width=182` e conferir os arquivos gerados no iOS e no Android
- [X] T004 iOS: `RNBootSplash.initWithStoryboard("BootSplash", rootView:)` em `ios/FiapSchool/SceneDelegate.swift` (`customize`); `UILaunchStoryboardName` = `BootSplash` (o `LaunchScreen.storyboard` antigo fica no projeto, sem uso)
- [X] T005 Android: `RNBootSplash.init(this, R.style.BootTheme)` em `MainActivity.kt` (`onCreate`)
- [X] T006 Teste em `__tests__/App.test.tsx`: `hide` chamado uma vez após ler a sessão, `fade: true`; com "Reduzir movimento", `fade: false` (FR-003 a FR-005); mock em `jest.setup.ts`
- [X] T007 `App.tsx`: chamar `BootSplash.hide({ fade })` na primeira saída de `restoring` (research R4)
- [X] T008 `yarn tsc --noEmit`, `yarn lint`, `yarn jest`; build iOS e validar quickstart 1, 3, 4, 5 (validado no iPhone 17 em 2026-12-20: splash da Capa, sem tela branca, abre na agenda)
- [X] T009 Build Android e validar quickstart 2 (validado pelo responsável no emulador Android API 37 em 2026-12-19)
- [X] T010 Comparar com o frame "Capa" (P1, P2); atualizar `README.md` e `CLAUDE.md` (feito em 2026-12-19 com os nós do Figma; ver research.md, "Conferência com o Figma")
- [X] T011 Ícone do app no iOS (1024 universal) e no Android (adaptativo, comum e redondo)
  (FR-007); conferido no emulador Android em 2026-12-20
- [X] T012 Remover `src/assets/bootsplash/` (imagens para animação de saída em JS, que o app não usa); o comando de geração não usa mais `--assets-output` (2026-12-20)
