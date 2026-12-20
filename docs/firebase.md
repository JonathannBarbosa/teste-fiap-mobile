# Modo Firebase (opcional)

O app escolhe a fonte de dados pelo arquivo `.env`:

- **Sem `.env`** (padrão): dados de `docs/responsaveis.json` e login por CPF. Não precisa
  configurar nada.
- **Com `.env` preenchido**: Firebase Authentication e Firestore. O login aceita CPF ou e-mail,
  em duas abas, "CPF" e "E-MAIL". A sessão fica salva pelo Firebase.

## Segurança

- O login por CPF não consulta nada antes de autenticar: o CPF vira um e-mail interno
  (`<cpf>@cpf.fiapschool.app`), que é uma segunda conta do mesmo responsável, com a mesma senha.
  Assim não existe consulta pública de CPF para e-mail.
- Cada conta só lê o próprio documento, e o app nunca grava (`firestore.rules`).
- O cadastro público de contas fica desligado; só o seed cria contas, com o login de
  administrador do Firebase CLI, que fica só na sua máquina.
- As contas do Firebase não usam as senhas do JSON, que vão dentro do app no modo JSON. O seed
  gera uma senha aleatória por responsável e a guarda em `.senhas-firebase.json`, fora do git.

## Configurar o Firebase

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

Modo Firebase (contas criadas pelo `yarn seed`), por CPF ou por e-mail:

| Responsável | CPF | E-mail |
|---|---|---|
| Gustavo | `969.294.560-04` | `gustavo@example.com` |
| Adelaide | `508.795.670-07` | `adelaide@example.com` |

A senha de cada um está em `.senhas-firebase.json`, criado pelo `yarn seed`.
