# FIAP School Mobile

App React Native para responsáveis acompanharem aulas e boletim dos alunos.

## Requisitos

- Node ≥ 22.11 e yarn 3.6.4 (`corepack enable`)
- iOS: Xcode com simulador (dependências nativas via Swift Package Manager, sem CocoaPods)
- Android: JDK Zulu 17 e Android SDK (`~/Library/Android/sdk`) com um emulador

## Instalação e execução

```sh
yarn install
yarn start                 # Metro
yarn ios                   # outro terminal; ou: yarn ios --simulator "iPhone 17"
yarn android
```

Ao adicionar ou remover uma biblioteca nativa, o próximo build do iOS atualiza o SPM. Para
atualizar à mão: `npx react-native spm update`.

## Verificações

```sh
yarn tsc --noEmit
yarn lint
yarn test
```

## Credenciais de teste

Os dados vêm de `docs/responsaveis.json`. Exemplo: CPF `969.294.560-04`, senha `123456`.

## Dependências e motivos

| Pacote | Motivo |
|---|---|
| `@shopify/restyle` | tema e tokens do Figma (exigido pelo teste) |
| `react-native-reanimated` + `react-native-worklets` | animações na UI thread |
| `@react-native-async-storage/async-storage` | sessão persistida (só o id do responsável) |
| `react-native-safe-area-context` | área segura (botão no rodapé) |
| `@testing-library/react-native` (dev) | testes de componente |

Fonte Montserrat (SIL OFL) em `src/assets/fonts`, linkada com `npx react-native-asset`.

## Decisões (ADRs)

- [0001 - Destino provisório após o login](docs/adr/0001-destino-provisorio-pos-login.md)

## Processo (Spec-Driven Development)

Desenvolvido com o GitHub Spec Kit. Princípios em `.specify/memory/constitution.md`. Cada
feature passa por `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` →
`/speckit-tasks` → `/speckit-analyze` → `/speckit-implement`, com artefatos em
`specs/<nnn-nome>/`.

| Feature | Status |
|---|---|
| 001-login | implementada |
| 002-cabecalho-rodape, 003-agenda, 004-boletim | spec aprovada |
| 005-selecionar-aluno | spec em revisão |
