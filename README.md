# FIAP School Mobile

App React Native para responsáveis acompanharem aulas e boletim dos alunos.

## Funcionalidades Adicionais

Todos os requisitos do teste foram atendidos, validados em iOS e Android e conferidos com o
Figma. Além deles:

- **Bônus**: navegação entre anos anteriores no boletim.
- **Extras**:
  - splash screen e ícone do app;
  - 283 testes unitários (96% de cobertura de linhas);
  - cenários de erro tratados (sem alunos, sem dados, arquivo inválido), com "TENTAR NOVAMENTE";
  - Firebase (Authentication e Firestore), com login por CPF ou e-mail em abas animadas, regras
    de segurança e script de carga dos dados;
  - dados offline criptografados no aparelho (Keychain no iOS, Keystore no Android).
- **Login e sessão**: preenchimento pelo gerenciador de senhas, lembrança do último tipo de
  login, mensagem própria para excesso de tentativas, volta ao login quando a sessão é encerrada
  fora do app e confirmação ao sair (o voltar do Android nunca desconecta).
- **Agenda**: atalho para o próximo dia com aulas; a lista de dias fecha pelo voltar ou por um
  toque fora.
- **Boletim**: rolagem até o trimestre aberto, "VER TODAS" / "FECHAR TODAS", ordenação por nota,
  faltas ou nome em menu nativo e puxar para atualizar (modo Firebase).
- **Acessibilidade**: no leitor de tela, cada disciplina é lida com nota e faltas, a agenda tem um
  resumo do dia, a troca de aluno é anunciada e os seletores são lidos como lista de escolha; a
  fonte grande do sistema não corta texto.
- **Interface**: animações em todas as telas, respeitando a opção "reduzir movimento"; tocar na
  aba ativa volta ao topo.
- **Documentação e processo**: Spec-Driven Development (GitHub Spec Kit) com IA em 10 specs,
  [documentação técnica](docs/arquitetura.pdf) no formato arc42 com referências às normas ISO/IEC,
  [`AGENTS.md`](AGENTS.md) para qualquer ferramenta de IA e auditoria de segurança registrada.

Os detalhes de cada item estão em [Telas](#telas) e nas specs em `specs/`.

## Requisitos

- Node ≥ 22.11 e yarn 3.6.4 (`corepack enable`)
- iOS: Xcode com simulador (dependências nativas via Swift Package Manager, sem CocoaPods)
- Android: JDK Zulu 17 e Android SDK (`~/Library/Android/sdk`) com um emulador

## Instalação e execução

```sh
yarn install
npx react-native spm update  # só na primeira vez: gera os pacotes nativos do iOS (SPM)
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

### Cobertura de testes

```sh
yarn test --coverage
```

O relatório sai no terminal e em `coverage/lcov-report/index.html` (pasta ignorada pelo git).
Medição de 2026-12-20: 33 suítes, 283 testes, todos passando.

| Métrica | Cobertura |
| --- | --- |
| Instruções | 96,30% |
| Ramificações | 92,07% |
| Funções | 92,13% |
| Linhas | 96,53% |

Os testes cobrem domínio (CPF, e-mail, autenticação), fontes de dados (JSON e Firebase),
sessão, aluno selecionado, telas (login, agenda, boletim, seleção de aluno) e os cenários de
erro da spec 007. O que fica fora: o SDK do Firebase real (mockado) e o layout nativo, validado
nos aparelhos.

## Dados: JSON ou Firebase

O app escolhe a fonte de dados pelo arquivo `.env`:

- **Sem `.env`** (padrão): dados de `docs/responsaveis.json` e login por CPF. Não precisa
  configurar nada.
- **Com `.env` preenchido**: Firebase Authentication e Firestore. O login aceita CPF ou e-mail,
  escolhidos em duas abas, "CPF" e "E-MAIL", com traço animado (acréscimo ao Figma). A sessão fica salva pelo Firebase.

Segurança no modo Firebase:

- O login por CPF não consulta nada antes de autenticar: o CPF vira um e-mail interno
  (`<cpf>@cpf.fiapschool.app`), que é uma segunda conta do mesmo responsável, com a mesma senha.
  Assim não existe consulta pública de CPF para e-mail.
- Cada conta só lê o próprio documento, e o app nunca grava (`firestore.rules`).
- O cadastro público de contas fica desligado; só o seed cria contas, com o login de
  administrador do Firebase CLI, que fica só na sua máquina.
- As contas do Firebase não usam as senhas do JSON, que vão dentro do app no modo JSON. O seed
  gera uma senha aleatória por responsável e a guarda em `.senhas-firebase.json`, fora do git.

### Configurar o Firebase

1. Crie um projeto em https://console.firebase.google.com (o Google Analytics não é necessário).
2. Em **Authentication → Método de login**, ative **E-mail/senha**.
3. Em **Firestore Database**, crie o banco em modo de produção (região sugerida:
   `southamerica-east1`).
4. Em **Configurações do projeto → Seus apps**, registre um app **Web** (`</>`) e copie os
   valores do `firebaseConfig`.
5. Copie o exemplo e preencha com esses valores:
   ```sh
   cp .env.example .env
   ```
   O `.env` fica fora do git.
6. Entre no Firebase CLI com a conta dona do projeto e publique as regras de `firestore.rules`:
   ```sh
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules --project <id-do-projeto>
   ```
7. Envie os dados do JSON para o Firebase. O seed usa o login do passo 6, cria as contas (e-mail
   e CPF de cada responsável), grava um documento por conta em `responsaveis/{uid}`, sem CPF e sem
   senha, e desliga o cadastro público de contas. Na primeira vez, gera as senhas das contas em
   `.senhas-firebase.json` (só o seu usuário lê o arquivo). Pode rodar de novo quando quiser; as
   senhas do arquivo são mantidas:
   ```sh
   yarn seed
   ```
8. Reinicie o Metro com cache limpo, porque o `.env` é lido na compilação:
   ```sh
   yarn start --reset-cache
   ```

Para voltar ao JSON, apague o `.env` e reinicie o Metro com `--reset-cache`.

## Credenciais de teste

Modo JSON (sem `.env`), dados de `docs/responsaveis.json`:

| Responsável | CPF | Senha | Alunos |
|---|---|---|---|
| Gustavo | `969.294.560-04` | `123456` | Rafael e Joana |
| Adelaide | `508.795.670-07` | `987654` | Bianca |

Modo Firebase (contas criadas pelo `yarn seed`), por CPF ou por e-mail:

| Responsável | CPF | E-mail |
|---|---|---|
| Gustavo | `969.294.560-04` | `gustavo@example.com` |
| Adelaide | `508.795.670-07` | `adelaide@example.com` |

A senha de cada um está em `.senhas-firebase.json`, criado pelo `yarn seed`.

## Demonstração

<table>
  <tr>
    <td align="center"><img src="docs/gifs/login.gif" width="240" alt="Login"><br><sub>Login: abas CPF / E-MAIL, senha errada,<br>login e escolha do aluno</sub></td>
    <td align="center"><img src="docs/gifs/agenda.gif" width="240" alt="Agenda"><br><sub>Agenda: próximo dia com aulas<br>e lista de dias</sub></td>
    <td align="center"><img src="docs/gifs/boletim.gif" width="240" alt="Boletim"><br><sub>Boletim: ano anterior, VER TODAS, ordenar<br>e rolar até o trimestre aberto</sub></td>
  </tr>
</table>

## Telas

Prints do iPhone 17 no modo Firebase. No Android as telas são iguais. As abas "CPF | E-MAIL"
do login só aparecem no modo Firebase; ao trocar, o traço turquesa desliza até a aba escolhida.
No modo JSON o login é só por CPF, como no Figma.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/01-splash.png" width="240" alt="Splash screen"><br><sub>Splash screen</sub></td>
    <td align="center"><img src="docs/screenshots/02-login.png" width="240" alt="Login por CPF"><br><sub>Login por CPF</sub></td>
    <td align="center"><img src="docs/screenshots/02b-login-email.png" width="240" alt="Login por e-mail (modo Firebase)"><br><sub>Login por e-mail (modo Firebase)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/03-erro.png" width="240" alt="Login com erro"><br><sub>Login com erro</sub></td>
    <td align="center"><img src="docs/screenshots/04-selecao.png" width="240" alt="Escolha do aluno após o login"><br><sub>Escolha do aluno após o login</sub></td>
    <td align="center"><img src="docs/screenshots/05-agenda.png" width="240" alt="Agenda"><br><sub>Agenda</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/06-dias.png" width="240" alt="Lista de dias"><br><sub>Lista de dias</sub></td>
    <td align="center"><img src="docs/screenshots/07-semaulas.png" width="240" alt="Dia sem aulas"><br><sub>Dia sem aulas</sub></td>
    <td align="center"><img src="docs/screenshots/08-boletim.png" width="240" alt="Boletim"><br><sub>Boletim</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/09-notas.png" width="240" alt="Notas e faltas (VER TODAS)"><br><sub>Notas e faltas (VER TODAS)</sub></td>
    <td align="center"><img src="docs/screenshots/10-ordenar.png" width="240" alt="Ordenar disciplinas (menu nativo)"><br><sub>Ordenar disciplinas (menu nativo)</sub></td>
    <td align="center"><img src="docs/screenshots/11-perfil.png" width="240" alt="Trocar perfil"><br><sub>Trocar perfil</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/12-sair.png" width="240" alt="Confirmação de SAIR"><br><sub>Confirmação de SAIR</sub></td>
  </tr>
</table>

- **Login**: CPF com máscara, senha e sessão mantida no aparelho (só o id do responsável). No
  modo Firebase, abas "CPF" e "E-MAIL" com traço animado. Sem recuperação de senha nem cadastro,
  como pede o teste.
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
  do Android pede confirmação para sair) e por "TROCAR PERFIL" (com "FECHAR" e o aluno atual destacado).
- **Splash screen**: logo "FIAP SCHOOL" do login no fundo preto, nativa (iOS e Android), some com
  fade quando a sessão termina de ser lida.
- **Informações faltando**: responsável sem alunos, aluno sem agenda ou boletim e dados fora do
  formato mostram uma mensagem em vez de tela vazia ou erro (cobertos por testes; o JSON do teste
  não tem esses casos).
- **Melhorias de uso** (spec 009):
  - **Sessão e navegação**: "SAIR" pede confirmação ("Sair da conta?"). O voltar do Android
    nunca encerra a sessão: no BOLETIM vai para a AGENDA. Tocar na aba ativa volta ao topo. Ao
    trocar de aluno, o conteúdo volta com fade.
  - **Login**: aceita o preenchimento pelo gerenciador de senhas. No modo Firebase, abas "CPF" e
    "E-MAIL" com traço animado, abrindo no último tipo usado, e mensagem própria quando há
    tentativas demais. Durante o login, três pontos pulsam no botão.
  - **Agenda**: a lista de dias fecha pelo voltar ou por um toque fora. Num dia sem aulas,
    "VER PRÓXIMO DIA COM AULAS" leva ao próximo dia com aulas.
  - **Boletim**: abrir um trimestre rola a tela até as disciplinas. Uma barra sobre elas traz
    "VER TODAS" (abre todas de uma vez) e o menu nativo para ordenar por maior ou menor nota,
    mais faltas ou nome. Fechar o trimestre recolhe as disciplinas, que entram em cascata ao
    abrir e encolhem ao fechar. Abrir uma disciplina faz as linhas de baixo deslizarem; trocar
    de ano traz os trimestres com fade. No Android, o menu de ordenar usa as cores do app.
  - **Erros e dados**: um erro inesperado mostra "TENTAR NOVAMENTE" em vez de fechar o app. No
    modo Firebase, puxar a tela para baixo relê os dados, a falta de rede ao reabrir também
    oferece "TENTAR NOVAMENTE" e uma sessão encerrada fora do app volta ao login.
  - **Acessibilidade**: o leitor de tela (VoiceOver/TalkBack) lê cada disciplina com nota e
    faltas ("Matemática I, nota 7,5, 2 faltas"), lê um resumo do dia na agenda ("6 aulas, das
    07:15 às 12:15"), anuncia a troca de aluno ("Mostrando Joana") e trata os seletores de dia e
    de ano como lista de escolha. Com a fonte do sistema aumentada, os textos crescem sem cortar.
- **Últimos dados sem internet** (spec 010, modo Firebase): cada leitura do Firestore guarda uma
  cópia criptografada (Keychain no iOS, AES-GCM com chave no Keystore no Android, via
  `react-native-keychain`); sem rede, o app reabre com ela. SAIR apaga a cópia.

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
| `firebase` | Auth e Firestore no modo Firebase (SDK JS, sem módulo nativo) |
| `react-native-keychain` | cópia criptografada dos dados para abrir sem internet (spec 010) |
| `@react-native-menu/menu` | menu nativo do iOS e do Android para ordenar as disciplinas (spec 009) |
| `react-native-dotenv` (dev) | lê a config do Firebase do `.env` |
| `@testing-library/react-native` (dev) | testes de componente |

Fonte Montserrat Regular, Medium, SemiBold e Bold (SIL OFL) em `src/assets/fonts`, linkada com `npx react-native-asset`.

## Documentação técnica

[docs/arquitetura.md](docs/arquitetura.md): arquitetura no modelo arc42, com rastreabilidade
dos requisitos (ISO/IEC/IEEE 29148), metas e cenários de qualidade (ISO/IEC 25010), visões e
decisões (ISO/IEC/IEEE 42010), estratégia de testes (ISO/IEC/IEEE 29119) e processo SDD
(ISO/IEC/IEEE 12207). Versão em PDF: [docs/arquitetura.pdf](docs/arquitetura.pdf).

## Decisões

Cada feature registra decisões (Decisão / Motivo / Alternativas) no seu `research.md`, inclusive
a conferência com o Figma, como no Spec Kit:
[001](specs/001-login/research.md), [002](specs/002-cabecalho-rodape/research.md),
[003](specs/003-agenda/research.md), [004](specs/004-boletim/research.md),
[005](specs/005-selecionar-aluno/research.md), [006](specs/006-splash-screen/research.md),
[007](specs/007-cenarios-de-erro/plan.md), [008](specs/008-firebase/research.md),
[009](specs/009-melhorias/research.md), [010](specs/010-dados-offline/research.md).

Acréscimos ao Figma, todos aprovados e registrados na spec: abas "CPF | E-MAIL" no login
(modo Firebase), barra "VER TODAS" / ordenar no trimestre aberto e "VER PRÓXIMO DIA COM AULAS"
no dia sem aulas, os três pontos no botão durante o login e o ícone do app (FIAP SCHOOL no fundo preto).

## Processo (Spec-Driven Development)

Desenvolvido com o GitHub Spec Kit. Princípios em `.specify/memory/constitution.md`. Cada
feature passa por `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` →
`/speckit-tasks` → `/speckit-analyze` → `/speckit-implement`, com artefatos em
`specs/<nnn-nome>/`.

As instruções para agentes de IA ficam em [`AGENTS.md`](AGENTS.md), que vale para qualquer
ferramenta (o `CLAUDE.md` só o importa). Os comandos do Spec Kit vêm instalados para o Claude
Code; para outra IA, `specify integration install <nome>` (ex.: `codex`, `cursor-agent`,
`copilot`, `gemini`).

| Feature | Status |
|---|---|
| 001-login | implementada, validada em iOS e Android, conferida com o Figma |
| 002-cabecalho-rodape | implementada, validada em iOS e Android, conferida com o Figma |
| 003-agenda | implementada, validada em iOS e Android, conferida com o Figma |
| 004-boletim | implementada, validada em iOS e Android, conferida com o Figma |
| 005-selecionar-aluno | implementada, validada em iOS e Android, conferida com o Figma |
| 006-splash-screen | implementada, validada em iOS e Android |
| 007-cenarios-de-erro | implementada, coberta por testes |
| 008-firebase | implementada, validada em iOS e Android |
| 009-melhorias | implementada, validada em iOS e Android (gerenciador de senhas e sessão revogada só por testes) |
| 010-dados-offline | implementada, validada no Android e coberta por testes |
