# Plano de Implementação: Cenários de informações faltando

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

## Resumo

Mensagens para responsável sem alunos, aluno sem agenda ou boletim, e dados que não carregam.
Sem dependência nova, sem token novo (reuso de `emptyDay`, `m`).

## Decisões

- **D1** Dados: `carregar(raw)` devolve a lista ou `null` (em vez de lançar erro);
  `dadosDisponiveis()` diz se carregou. `agenda` e `boletim` ausentes viram `[]` (FR-005, FR-006).
- **D2** Tela de erro: `DataErrorScreen` em `App.tsx` quando `!dadosDisponiveis()`; a splash some
  do mesmo jeito (006).
- **D3** Abas: a casca passa `semAlunos` (estado `ready` com aluno `null`); componente
  `EmptyMessage` (texto `emptyDay`, centro, `marginTop m`, `FadeIn` 300 ms) (FR-001, FR-004, FR-007).
- **D4** Aluno sem agenda: `EmptyDay` sem `DaySelector` (FR-003).

## Constitution Check

I OK (textos aprovados, sem elemento novo do Figma) · II OK · III OK (tokens existentes) ·
IV OK (fade ≤ 400 ms) · V OK (testes por caso) · VI OK · VII OK.

## Matriz de Rastreabilidade

| Requisito | Spec | Onde | Tasks | Teste |
|---|---|---|---|---|
| FR-001 | US1 c1, c2 | AgendaScreen, BoletimScreen, EmptyMessage | T003, T005 | `missing-data.test.tsx` |
| FR-002 | US1 c3 | Header, SelectedStudentContext (já existe) | T003 | `missing-data.test.tsx` |
| FR-003 | US2 c1 | AgendaScreen | T003, T005 | `missing-data.test.tsx` |
| FR-004 | US2 c2 | BoletimScreen | T003, T005 | `missing-data.test.tsx` |
| FR-005 | US2 c3 | responsaveis.ts | T001, T002 | `responsaveis.test.ts` |
| FR-006 | US3 c1 | responsaveis.ts, App.tsx, DataErrorScreen | T001, T002, T004, T006 | `responsaveis.test.ts`, `missing-data.test.tsx` |
| FR-007 | todos | EmptyMessage, DataErrorScreen | T005, T006 | `missing-data.test.tsx` |
| SC-001, SC-002 | — | — | T007 | `yarn jest` |
