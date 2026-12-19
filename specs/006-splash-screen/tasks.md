# Tasks: Splash screen

**Entrada**: `specs/006-splash-screen/` | **Testes**: obrigatórios (constitution V).

- [ ] T001 Instalar `react-native-bootsplash@7.4.1` (yarn) e rodar `npx react-native spm update`
- [ ] T002 Gerar o logo-fonte: `docs/figma/logo-fiap.svg` quando exportado (P1); até lá, recorte do "FIAP" de `docs/figma/login.png` (frame 1, x 53–236, y 100–149) em `src/assets/bootsplash-source/logo-fiap.png`
- [ ] T003 Rodar `yarn react-native-bootsplash generate <logo> --platforms=android,ios --background=000000 --logo-width=184 --assets-output=src/assets/bootsplash` e conferir os arquivos gerados no iOS e no Android
- [ ] T004 iOS: `RNBootSplash.initWithStoryboard("BootSplash", rootView:)` em `ios/FiapSchool/SceneDelegate.swift` (`customize`); `UILaunchStoryboardName` = `BootSplash`; remover `LaunchScreen.storyboard`
- [ ] T005 Android: `RNBootSplash.init(this, R.style.BootTheme)` em `MainActivity.kt` (`onCreate`)
- [ ] T006 Teste em `__tests__/App.test.tsx`: `hide` chamado uma vez após ler a sessão, `fade: true`; com "Reduzir movimento", `fade: false` (FR-003 a FR-005); mock em `jest.setup.ts`
- [ ] T007 `App.tsx`: chamar `BootSplash.hide({ fade })` na primeira saída de `restoring` (research R4)
- [ ] T008 `yarn tsc --noEmit`, `yarn lint`, `yarn jest`; build iOS e validar quickstart 1, 3, 4, 5
- [ ] T009 Build Android e validar quickstart 2
- [ ] T010 Comparar com o frame "Capa" (P1, P2); atualizar `README.md` e `CLAUDE.md`
