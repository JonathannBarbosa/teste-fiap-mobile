# Tasks: Cenários de informações faltando

- [ ] T001 Teste em `__tests__/responsaveis.test.ts`: `carregar` devolve `null` para JSON inválido; aluno sem `agenda`/`boletim` vira `[]` (FR-005, FR-006)
- [ ] T002 `src/features/auth/data/responsaveis.ts`: `carregar`, `dadosDisponiveis`, campos opcionais (D1)
- [ ] T003 Testes em `__tests__/missing-data.test.tsx`: responsável sem alunos (agenda, boletim, cabeçalho), aluno sem agenda, aluno sem boletim (FR-001 a FR-004)
- [ ] T004 Teste: com `dadosDisponiveis` falso, `App` mostra `data-error` e não o login (FR-006)
- [ ] T005 `EmptyMessage`, `AgendaScreen`, `BoletimScreen`, casca (`semAlunos`) (D3, D4)
- [ ] T006 `DataErrorScreen` e `App.tsx` (D2)
- [ ] T007 `tsc`, `lint`, `jest`; atualizar `README.md` e `CLAUDE.md`
