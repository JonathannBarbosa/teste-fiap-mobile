# Tasks: Dados e login pelo Firebase

- [X] T001 `.gitignore` com `.env` (feito) e `.env.example` com as 6 chaves vazias
- [X] T002 `react-native-dotenv` no `babel.config.js` (`moduleName: '@env'`, `allowUndefined: true`) e tipos em `src/types/env.d.ts`; mock de `@env` no Jest
- [X] T003 `dataSource.ts`: modo `firebase` quando `FIREBASE_PROJECT_ID` existe, senão `json` (R8)
- [X] T004 Testes de `firebase.ts` com mocks: entrar ok, credencial inválida, rede, documento ausente, restaurar, sair
- [X] T005 `firebase.ts`: `initializeAuth` com `getReactNativePersistence(appStorage)`, `entrar`, `restaurar`, `sair`, validação com `carregar` (R2, R4, R7)
- [X] T006 Testes do login em modo e-mail: rótulo, teclado, botão habilitado, erro
- [X] T007 `LoginScreen` com modo e-mail (R7)
- [X] T008 `AuthContext` usando a fonte de dados (restaurar e sair pelo modo)
- [X] T009 `scripts/seed-firebase.mjs` e `yarn seed` (R6)
- [X] T010 `firestore.rules` (R5)
- [X] T011 README: passo a passo do Firebase (criar projeto, Auth e-mail/senha, Firestore, regras, `.env`, `yarn seed`, rodar)
- [X] T012 `tsc`, `lint`, `jest`; validar no iPhone 17 com o projeto real (quickstart)
