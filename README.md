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

Os dados vêm de `docs/responsaveis.json`.

| Responsável | CPF | Senha | Alunos |
|---|---|---|---|
| Gustavo | `969.294.560-04` | `123456` | Rafael e Joana |
| Adelaide | `508.795.670-07` | `987654` | Bianca |

## Telas

- **Login**: CPF com máscara, senha e sessão mantida no aparelho (só o id do responsável).
- **Casca autenticada**: cabeçalho com saudação e aluno selecionado, "TROCAR PERFIL" (para quem
  tem mais de um aluno), "SAIR" e rodapé AGENDA / BOLETIM.
  O último aluno selecionado é lembrado ao reabrir o app; "SAIR" apaga sessão e aluno lembrado.
  Cabeçalho, título e conteúdo rolam juntos; só o rodapé fica fixo.
- **Agenda**: seletor de dia ("16 de março, domingo") com os dias da agenda do aluno, aulas do
  dia (horário e disciplina) ou "Sem aulas neste dia" com a ilustração. O dia escolhido continua
  ao trocar de aba e volta ao primeiro dia ao trocar de aluno ou reabrir o app.
- **Boletim**: seletor de ano ("7EF - 2025", mais recente primeiro), três trimestres que abrem
  a lista de disciplinas e cada disciplina abre nota ("9,5") e faltas; sem nota, "-". Ano e
  itens abertos continuam ao trocar de aba e voltam ao inicial ao trocar de aluno ou reabrir o app.
- **Seleção do aluno**: "Escolha o perfil que você quer visualizar" com um cartão por aluno.
  Abre logo após o login para quem tem mais de um aluno e nenhum lembrado (sem "FECHAR"; o voltar
  do Android encerra a sessão) e por "TROCAR PERFIL" (com "FECHAR" e o aluno atual destacado).
- **Splash screen**: logo "FIAP" da capa do Figma no fundo preto, nativa (iOS e Android), some com
  fade quando a sessão termina de ser lida.
- **Informações faltando**: responsável sem alunos, aluno sem agenda ou boletim e dados fora do
  formato mostram uma mensagem em vez de tela vazia ou erro (cobertos por testes; o JSON do teste
  não tem esses casos).

## Android 17 (API 37) em modo de desenvolvimento

O build de debug pede a permissão de rede local (`ACCESS_LOCAL_NETWORK`) para falar com o
Metro. Se o diálogo não responder no emulador:

```sh
adb reverse tcp:8081 tcp:8081
adb shell pm grant com.fiapschool android.permission.ACCESS_LOCAL_NETWORK
```

Para builds mais rápidos no emulador: `yarn android --active-arch-only`.

## Dependências e motivos

| Pacote | Motivo |
|---|---|
| `@shopify/restyle` | tema e tokens do Figma (exigido pelo teste) |
| `react-native-reanimated` + `react-native-worklets` | animações na UI thread |
| `@react-native-async-storage/async-storage` | sessão persistida (só o id do responsável) |
| `react-native-safe-area-context` | área segura (botão no rodapé) |
| `@testing-library/react-native` (dev) | testes de componente |

Fonte Montserrat Regular, Medium e Bold (SIL OFL) em `src/assets/fonts`, linkada com `npx react-native-asset`.

## Decisões

Cada feature registra decisões (Decisão / Motivo / Alternativas) no seu `research.md` e as
pendências abertas no `plan.md`, como no Spec Kit:
[001-login](specs/001-login/research.md), [002-cabecalho-rodape](specs/002-cabecalho-rodape/research.md),
[003-agenda](specs/003-agenda/research.md).

## Processo (Spec-Driven Development)

Desenvolvido com o GitHub Spec Kit. Princípios em `.specify/memory/constitution.md`. Cada
feature passa por `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` →
`/speckit-tasks` → `/speckit-analyze` → `/speckit-implement`, com artefatos em
`specs/<nnn-nome>/`.

| Feature | Status |
|---|---|
| 001-login | implementada, validada em iOS e Android |
| 002-cabecalho-rodape | implementada, validada em iOS e Android (comparação final com o Figma pendente) |
| 003-agenda | implementada, validada no iOS (Android e comparação final com o Figma pendentes) |
| 004-boletim | implementada, validada no iOS (Android e comparação final com o Figma pendentes) |
| 006-splash-screen | implementada, validada no iOS (Android e logo exportado do Figma pendentes) |
| 007-cenarios-de-erro | implementada, coberta por testes |
| 005-selecionar-aluno | implementada, validada no iOS (Android e comparação final com o Figma pendentes) |
