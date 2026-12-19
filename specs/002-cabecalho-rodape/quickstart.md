# Quickstart: validar cabeçalho e rodapé

## Pré-requisitos

- `yarn install`; Metro rodando (`yarn start`).
- iOS: `yarn ios --simulator "iPhone 17"`. Android: emulador aberto e `yarn android`.
- Credenciais em `README.md` (Gustavo e Adelaide).

## Verificações automáticas

```sh
yarn tsc --noEmit
yarn lint
yarn jest
```

## Roteiro manual

| # | Passo | Esperado |
|---|---|---|
| 1 | Entrar como Gustavo | AGENDA ativa; "Olá, GUSTAVO", "RAFAEL", "7EF - RM 12567 - Matutino"; título "AGENDA" |
| 2 | Conferir a barra de ações | logo à esquerda; "TROCAR PERFIL" e "SAIR" à direita |
| 3 | Tocar "TROCAR PERFIL" | nada acontece (provisório, FR-009) |
| 4 | Tocar "BOLETIM" | título "BOLETIM"; aba BOLETIM turquesa, AGENDA branca; transição animada |
| 5 | Tocar "AGENDA" | volta ao título "AGENDA" |
| 6 | Fechar e reabrir o app | entra direto com Rafael selecionado |
| 7 | Tocar "SAIR" | tela de login |
| 8 | Fechar e reabrir o app | tela de login |
| 9 | Entrar como Adelaide | "Olá, ADELAIDE", "BIANCA", "1EF - RM 13752 - Tarde"; sem "TROCAR PERFIL" |
| 10 | Ativar "Reduzir movimento" e trocar de aba | troca sem animação |
| 11 | Gravar a tela (iOS: `xcrun simctl io booted recordVideo`) e trocar de aba; contar os quadros entre o toque e a mudança de cor | resposta visual em até 100 ms (SC-004) |
| 12 | Comparar com `docs/figma/aulas.png` e `docs/figma/boletim.png` | cabeçalho, título e rodapé batem |
