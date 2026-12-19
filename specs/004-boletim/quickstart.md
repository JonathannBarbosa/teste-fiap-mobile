# Quickstart: validar o boletim

## Pré-requisitos

- Metro rodando (`yarn start`). iOS: `yarn ios --simulator "iPhone 17"` (ou só recarregar o app
  já instalado, pois a feature não muda código nativo). Credenciais em `README.md`.

## Verificações automáticas

```sh
yarn tsc --noEmit
yarn lint
yarn test
```

## Roteiro manual

| # | Passo | Esperado |
|---|---|---|
| 1 | Entrar como Gustavo e tocar BOLETIM | título "BOLETIM", seletor "7EF - 2025", três trimestres fechados |
| 2 | Tocar "1° TRIMESTRE" | 12 disciplinas em maiúsculas; seta para cima; abertura animada |
| 3 | Tocar "LÍNGUA PORTUGUESA" | "Nota: 9,5" e "Faltas: 0" |
| 4 | Tocar "PRODUÇÃO E INTERPRETAÇÃO DE TEXTOS" | "Nota: 8,0" e "Faltas: 1"; as duas abertas |
| 5 | Abrir "2° TRIMESTRE" e uma disciplina | "Nota: -" e "Faltas: -"; 1º continua aberto |
| 6 | Rolar a tela | cabeçalho e título sobem; rodapé fica |
| 7 | Tocar AGENDA e voltar a BOLETIM | tudo aberto como antes |
| 8 | Abrir o seletor e escolher "6EF - 2024" | lista fecha; trimestres de 2024 fechados |
| 9 | Fechar e reabrir o app, ir a BOLETIM | "7EF - 2025", tudo fechado |
| 10 | Entrar como Adelaide | seletor só "1EF - 2025" |
| 11 | Na agenda, escolher 17 e rolar | cabeçalho sobe junto (FR-009 da 003) |
| 12 | Ativar "Reduzir movimento" e abrir um trimestre | sem animação |
| 13 | Comparar com `docs/figma/boletim.png` | quatro estados batem (valores * de R8 conferidos) |
| 14 | Tocar um trimestre e cronometrar (gravação de tela, quadro a quadro) do toque ao início da abertura | ≤ 100 ms (SC-004) |
