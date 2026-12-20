# Plano de Implementação: Dados e login pelo Firebase

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

## Resumo

Login por e-mail no Firebase Auth e dados no Firestore, com o SDK JS (sem módulo nativo). Seed a
partir do JSON do teste, regras por usuário e passo a passo no README.

## Contexto Técnico

**Dependências novas**: `firebase` 13.5.1; dev: `react-native-dotenv` 3.4.11 (R1, R3).

**Armazenamento**: Firestore (dados), AsyncStorage (sessão do Firebase e aluno lembrado).

**Testes**: Jest com mock de `firebase/*` e de `@env`.

## Constitution Check

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK com ressalva: campo E-MAIL no lugar do CPF permitido pelo PDF; mesmo layout do Figma. |
| II. Stack | OK. SDK JS, sem nativo; documentação oficial (R1). |
| III. Design | OK. Nenhum token novo. |
| IV. Performance | OK. Uma leitura no Firestore por login. |
| V. Qualidade | OK. Testes com mocks; validação dos dados reusada. |
| VI. Segurança | OK. Regras por `uid` (R5); config só no `.env` (R3); senhas não aparecem em log nem no Firestore. |
| VII. Simplicidade | OK. Fonte de dados com dois modos atrás do mesmo contrato. |

## Pendências para aprovação

- **P1** (R8): sem `.env`, app com JSON e CPF.
- **P2**: e-mails do seed (`@example.com`).
- **P3**: projeto Firebase do responsável e config no `.env` (para validar de verdade).

## Estrutura

```text
.env.example, babel.config.js (dotenv), src/types/env.d.ts
src/features/auth/data/firebase.ts        # init, entrar, restaurar, sair (R1, R2, R4, R7)
src/features/auth/data/dataSource.ts       # modo firebase/json (R8)
src/features/auth/state/AuthContext.tsx    # usa a fonte de dados
src/features/auth/screens/LoginScreen.tsx  # modo e-mail (R7)
scripts/seed-firebase.mjs, firestore.rules (R5, R6)
README.md (aponta para o guia) e docs/firebase.md (passo a passo)
```

## Matriz de Rastreabilidade

| Requisito | Spec | Onde | Tasks | Teste |
|---|---|---|---|---|
| FR-001 | US1 c1 | LoginScreen | T006, T007 | `LoginScreen.test.tsx` |
| FR-002 | US1 c2 | firebase.ts | T004, T005 | `firebase.test.ts` |
| FR-003 | US1 c2 | firebase.ts | T004, T005 | `firebase.test.ts` |
| FR-004 | US1 c3 | firebase.ts, LoginScreen | T004–T007 | `firebase.test.ts` |
| FR-005 | US1 c4, c5 | firebase.ts, AuthContext | T004, T005, T008 | `firebase.test.ts` |
| FR-006 | US2 c1 | seed-firebase.mjs | T009 | quickstart 1 |
| FR-007 | US2 c1 | README | T011 | quickstart 1 |
| FR-008 | US3 c1 | firebase.ts, LoginScreen | T004–T007 | `firebase.test.ts` |
| FR-009 | — | firestore.rules | T010 | quickstart 1 |
| FR-010 | — | .gitignore, .env.example | T001, T002 | `git check-ignore .env` |
| SC-001 | — | README | T011, T012 | quickstart 1–6 |
| SC-002 | — | .gitignore | T001 | `git status` |
