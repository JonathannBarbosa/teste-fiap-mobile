# Quickstart: validar a agenda

## Pré-requisitos

- `yarn install`; Metro rodando (`yarn start`).
- iOS: `yarn ios --simulator "iPhone 17"`. Android: emulador aberto e
  `yarn android --active-arch-only`.
- Credenciais em `README.md`.

## Verificações automáticas

```sh
yarn tsc --noEmit
yarn lint
yarn test
```

## Roteiro manual

| # | Passo | Esperado |
|---|---|---|
| 1 | Entrar como Gustavo | AGENDA; seletor "16 de março, domingo"; ilustração e "Sem aulas neste dia" |
| 2 | Tocar o seletor | lista com 16 a 22 de março; seta para cima; abertura animada |
| 3 | Tocar o seletor de novo | lista fecha; dia continua 16 |
| 4 | Abrir e escolher "17 de março, segunda-feira" | lista fecha; 6 aulas, primeira "07:15 - 08:00" / "Matemática I" |
| 5 | Escolher "22 de março, sábado" | estado sem aulas |
| 6 | Escolher 17, tocar BOLETIM e voltar a AGENDA | ainda 17 de março |
| 7 | Fechar e reabrir o app | volta a 16 de março |
| 8 | Entrar como Adelaide e escolher 17 | primeira aula "13:15 - 14:00" / "Língua Portuguesa" |
| 9 | Ativar "Reduzir movimento" e abrir o seletor | sem animação |
| 10 | Comparar com `docs/figma/aulas.png` | três estados batem (valores * de research R8 conferidos) |
| 11 | Escolher outro dia e cronometrar (gravação de tela, quadro a quadro) do toque até as aulas aparecerem | ≤ 300 ms (SC-004) |
