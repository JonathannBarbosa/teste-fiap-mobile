# Pesquisa: Dados e login pelo Firebase

**Feature**: 008-firebase | **Data**: 2026-12-19

## R1. SDK

- **Decisão**: SDK JavaScript `firebase` 13.5.1 (modular): `firebase/app`, `firebase/auth`,
  `firebase/firestore`.
- **Motivo**: sem módulo nativo, então não mexe no SPM do iOS nem no Gradle; o `@firebase/auth`
  tem a condição de exportação `react-native` (Metro do RN 0.89 resolve `exports`), com
  `initializeAuth` e `getReactNativePersistence`.
- **Alternativas**: `@react-native-firebase` (rejeitado: módulos nativos, CocoaPods/SPM,
  `GoogleService-Info.plist` e `google-services.json`).

## R2. Persistência da sessão

- **Decisão**: `initializeAuth(app, { persistence: getReactNativePersistence(appStorage) })`,
  reusando o AsyncStorage do app (`src/storage/appStorage.ts`). Restaurar com
  `onAuthStateChanged` (primeiro evento) em vez da chave `session` da 001.
- **Motivo**: FR-005; o próprio Firebase guarda e renova o token.
- **Risco**: os tipos padrão de `firebase/auth` não declaram `getReactNativePersistence`; importar
  de `@firebase/auth` com o tipo do build `rn` (verificar no `tsc`).

## R3. Configuração (`.env`)

- **Decisão**: `react-native-dotenv` 3.4.11 (plugin Babel, `allowUndefined: true`), módulo
  `@env`: `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`,
  `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`. `.env` no
  `.gitignore`; `.env.example` versionado sem valores.
- **Motivo**: FR-010, SC-002. O React Native não lê `.env` sozinho.
- **Alternativas**: `react-native-config` (rejeitado: módulo nativo).

## R4. Modelo no Firestore

- **Decisão**: coleção `responsaveis`, documento com id = `uid` do Auth, campos iguais ao JSON
  sem `cpf` e `senha`: `id`, `primeiroNome`, `sobrenome`, `alunos` (com `agenda` e `boletim`).
  O app valida o documento com a mesma validação do JSON (`carregar`).
- **Motivo**: FR-003; um documento por responsável, uma leitura por login.

## R5. Regras do Firestore

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /responsaveis/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Versionadas em `firestore.rules`; o README manda colar no console (FR-009).

## R6. Seed

- **Decisão**: `scripts/seed-firebase.mjs` (Node, mesmo SDK JS, lê `.env`): para cada responsável
  do JSON, cria a conta com o e-mail da tabela da spec e a senha de `.senhas-firebase.json` (R9; ou entra, se já existe)
  e grava o próprio documento. `yarn seed` no `package.json`.
- **Motivo**: FR-006 sem chave de conta de serviço (nenhum segredo de administrador); as regras
  de R5 permitem que cada um grave o próprio documento.

## R7. Login com e-mail

- **Decisão**: `LoginScreen` com modo `email`: rótulo "E-MAIL", `keyboardType="email-address"`,
  `autoCapitalize="none"`, `textContentType="emailAddress"`, sem máscara; botão habilitado com
  e-mail no formato `x@y.z` e senha não vazia; "próximo" do teclado leva à senha. Mesmo layout,
  tokens e animações da 001.
- Erros do Auth `auth/invalid-credential`, `auth/user-not-found`, `auth/wrong-password` e
  `auth/invalid-email` mostram a mensagem do Figma; `auth/network-request-failed` mostra
  "Sem conexão. Tente novamente." (FR-004, FR-008).

## R8. Modo sem `.env` (pendência P1)

- **Proposta**: sem `FIREBASE_PROJECT_ID`, o app usa o JSON e o login por CPF, como hoje.
- **Motivo**: quem roda o app sem configurar o Firebase ainda consegue usá-lo.

## R9. Senhas das contas do Firebase (auditoria de segurança, 2026-12-20)

- **Problema**: `responsaveis.ts` importa `docs/responsaveis.json` sem condição, então CPF e senha
  de cada responsável entram no pacote do app também no modo Firebase. Com o seed usando as mesmas
  senhas, quem extraísse o pacote entraria em qualquer conta, e as regras do Firestore, que isolam
  cada conta, deixariam de proteger.
- **Decisão**: o seed usa senhas próprias por CPF, lidas de `.senhas-firebase.json` (no
  `.gitignore`, permissão 600). Se faltar a senha de um responsável, ou se ela for curta ou igual à
  do JSON, o seed gera uma aleatória (12 bytes, base64url) e grava no arquivo. Nada é impresso.
- **Alternativas rejeitadas**: tirar o JSON do pacote no modo Firebase exigiria um passo de build
  só para isso (o Metro inclui todo `import` e `require` estático); manter as senhas do JSON
  mantém a falha.
- **Efeito**: o modo JSON não muda. Contas criadas antes desta decisão só trocam de senha quando o
  seed roda de novo.

Decisão do responsável (2026-12-20): não rodar o seed novo no projeto `teste-fiap-aluno`. As contas
seguem com as senhas do JSON, por serem dados fictícios de um teste. Quem montar o próprio projeto
Firebase com `yarn seed` já recebe senhas próprias.

## Referências

- https://firebase.google.com/docs/web/setup
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/firestore/security/get-started
- https://github.com/goatandsheep/react-native-dotenv

## R10. Passo a passo do Firebase fora do README (2026-12-20)

- **Decisão**: o passo a passo, a segurança e as credenciais do modo Firebase saem do README para
  `docs/firebase.md`; o README explica que o padrão é o JSON e liga para o guia.
- **Motivo**: o modo Firebase é opcional e quem avalia usa o JSON; o README fica mais curto e sem
  repetições. Decisão do responsável.
- **Alternativas**: manter tudo no README (como pedia a história 2 da spec), recusada pelo tamanho.

