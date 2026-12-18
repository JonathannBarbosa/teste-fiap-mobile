# Quickstart de validação: Login do responsável

Guia para provar a feature funcionando de ponta a ponta. Detalhes em
[contracts/](./contracts/) e [data-model.md](./data-model.md).

## Pré-requisitos

- Node ≥ 22.11, yarn 3.6.4, JDK Zulu 17, Android SDK em `~/Library/Android/sdk`, Xcode.
- Emulador Android e simulador iOS criados.

## Preparar e rodar

```sh
yarn install
npx react-native spm update   # iOS: atualiza o autolinking SPM após novas libs nativas
yarn start                    # Metro
yarn android                  # outro terminal
yarn ios
```

## Verificações automáticas

```sh
yarn tsc --noEmit
yarn lint
yarn test
```

Todas devem passar sem erros nem avisos (constitution V).

## Roteiro manual (iOS e Android)

Credenciais em `docs/responsaveis.json`: Gustavo `969.294.560-04` (2 alunos) e Adelaide (1 aluna).

| # | Passo | Esperado | Requisito |
|---|---|---|---|
| 1 | Abrir o app sem sessão | Tela de login no estado inicial do Figma, com animação de entrada | FR-009, FR-012, FR-013 |
| 2 | Digitar `96929456004` e letras no CPF | Campo mostra `969.294.560-04`; letras descartadas; botão desabilitado | FR-002, FR-004 |
| 3 | Digitar a senha | Asteriscos; botão habilita com animação | FR-003, FR-004 |
| 4 | Observar com teclado aberto | Botão logo acima do teclado | FR-015 |
| 5 | Senha errada + "FAZER LOGIN" | ~1 s de carregamento; mensagem de erro exata; continua no login | FR-005, FR-006 |
| 6 | Tocar várias vezes durante o carregamento | Só uma tentativa | FR-005 |
| 7 | Editar um campo | Mensagem some | FR-008 |
| 8 | CPF `111.111.111-11` + qualquer senha | Mesma mensagem de erro | FR-014 |
| 9 | Credenciais corretas pelo "entrar" do teclado | Carregamento e tela provisória (R6) | FR-007, FR-015 |
| 10 | Fechar o app por completo e reabrir | Tela provisória sem pedir login | FR-009 |
| 11 | "SAIR" provisório, reabrir | Tela de login | FR-009 |
| 12 | Comparar cada estado com o frame do Figma lado a lado | Iguais | FR-013, SC-005 |
| 13 | Fechar o app, abrir sem sessão e cronometrar até o campo CPF aceitar digitação | ≤ 1 s nas duas plataformas | SC-004 |
