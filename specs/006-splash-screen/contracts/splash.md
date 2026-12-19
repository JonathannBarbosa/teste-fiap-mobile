# Contrato: Splash screen

| Item | Valor |
|---|---|
| Fundo | `#000000` |
| Logo | "FIAP" do frame "Capa", centralizado, 182 dp de largura (provisório, P2) |
| Some quando | `AuthState.status` sai de `restoring` |
| Saída | `BootSplash.hide({ fade: true })`; com "Reduzir movimento", `fade: false` |
| iOS | `BootSplash.storyboard` via `SceneDelegate.customize`; `UILaunchStoryboardName` |
| Android | `R.style.BootTheme` via `MainActivity.onCreate` |
