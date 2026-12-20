# Tasks: Melhorias de uso

- [X] T001 Testes: SAIR pede confirmação; Cancelar mantém; Sair volta ao login (FR-001)
- [X] T002 Testes: voltar na seleção pede confirmação; voltar no BOLETIM vai à AGENDA; na AGENDA não sai (FR-002, FR-003)
- [X] T003 `confirmarSaida`, `Header`/casca e `BackHandler` das abas (R1)
- [X] T004 Testes: `recarregar` no firebase; `refresh` troca o responsável; falha mantém e alerta (FR-004, FR-005)
- [X] T005 `recarregar`/`recarregarFirebase`, `AuthContext.refresh`, `RefreshControl` na casca (R2)
- [X] T006 Testes: ErrorBoundary mostra erro e remonta; restauração com erro no Firestore mostra tela e tenta de novo; JSON inválido sem botão (FR-006 a FR-008)
- [X] T007 `ErrorBoundary`, `restoreError`/`retryRestore`, `DataErrorScreen` com `onRetry`, `App.tsx` (R3)
- [X] T009 Testes e implementação: aba ativa volta ao topo; lista de dias fecha por voltar e toque fora (FR-009, FR-010, R4)
- [X] T010 Testes e implementação: leitura completa da disciplina (FR-011, R5)
- [X] T011 Testes e implementação: rolar até o trimestre aberto (FR-012, R6)
- [X] T012 Teste e implementação: anunciar a troca de aluno (FR-013, R7)
- [X] T013 Testes e implementação: VER TODAS / FECHAR TODAS (FR-014, R8)
- [X] T014 Teste e implementação: fechar o trimestre recolhe as disciplinas (FR-015)
- [X] T015 Testes e implementação: resumo do dia e leitura das aulas na agenda (FR-016, R9)
- [X] T016 Teste e implementação: preenchimento por gerenciador de senhas (FR-017, R10)
- [X] T017 Testes e implementação: lembrar o tipo de login (FR-018, R11)
- [X] T018 Testes e implementação: sessão revogada no Firebase (FR-019, R12)
- [X] T019 Validar FR-016 a FR-019 no iPhone 17 (2026-12-20): FR-016 validado (rótulos lidos pela
  árvore de acessibilidade: resumo antes das aulas); FR-018 validado (e-mail e CPF lembrados após
  SAIR e ao reabrir); SAIR confirmado pelo responsável. Pendentes: FR-017 (ícone de chave; o
  simulador usa o teclado do Mac) e FR-019 (exige desativar o usuário no Firebase e esperar até 1 hora)
  Encerrada em 2026-12-20: FR-017 (ícone de chave) e FR-019 (sessão revogada) ficam cobertos por
  testes; no simulador o teclado do Mac esconde o teclado da tela, e FR-019 exige desativar a conta
  no Firebase e esperar até 1 hora.
- [X] T020 Testes e implementação: barra do trimestre com VER TODAS e ordenar pelo menu nativo
  (FR-014 revisto, FR-020, R13); validado no emulador Android e no iPhone 17 (2026-12-20)
- [X] T021 Testes e implementação: atalho no dia sem aulas (FR-021, R14); validado no iPhone 17
- [X] T022 Implementação: fonte grande sem cortar (FR-022, R15); validado no iPhone 17 com o tamanho
  de acessibilidade "accessibility-large"
- [X] T023 Testes e implementação: seletores como lista de escolha (FR-023)
- [X] T024 Testes e implementação: mensagem para muitas tentativas (FR-024)
- [X] T025 Testes e implementação: abas CPF / E-MAIL com traço animado no login (FR-025); validado
  no iPhone 17 em 2026-12-20
- [X] T026 Implementação: disciplinas em cascata ao abrir o trimestre (FR-026); conferido no
  iPhone 17 em 2026-12-20
- [X] T027 Implementação: fade do conteúdo ao trocar de aluno (FR-027)
- [X] T028 Testes e implementação: três pontos no botão durante o login (FR-028); conferido no
  iPhone 17 em 2026-12-20
- [X] T029 Implementação: fade dos trimestres ao trocar de ano (FR-029)
- [X] T030 Implementação: linhas deslizam ao abrir ou fechar uma disciplina (FR-030)
- [X] T031 Testes e implementação: lista encolhe ao fechar o trimestre (FR-031); conferido no
  emulador Android em 2026-12-20
- [X] T032 Implementação: tema escuro do Android para menu e alertas (FR-032); conferido no
  emulador Android em 2026-12-20
- [X] T008 `tsc`, `lint`, `jest`; validar no emulador Android e pelo responsável (2026-12-20); `README.md` e `CLAUDE.md`
