# Especificação da Funcionalidade: Cenários de informações faltando

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-19

**Status**: Aprovada (2026-12-19)

**Entrada**: extra do teste ("cenários de erro de informações faltando, por exemplo responsável
sem alunos", `docs/requisitos.md`). O Figma não tem telas de erro; textos aprovados pelo
responsável do projeto em 2026-12-19.

## Clarifications

### Session 2026-12-19

- Q: Que textos e visual usar, já que o Figma não define? → A: textos desta spec, no estilo do
  texto "Sem aulas neste dia" (variante `emptyDay`); aluno sem agenda usa o próprio estado
  "Sem aulas neste dia" com a ilustração.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Responsável sem alunos (Prioridade: P1)

**Teste Independente**: com um responsável sem alunos, agenda e boletim mostram "Nenhum aluno
vinculado a este responsável." e o cabeçalho não tem linha de aluno nem "TROCAR PERFIL".

1. **Dado** que entrei como responsável sem alunos, **Quando** vejo AGENDA, **Então** vejo o título
   e "Nenhum aluno vinculado a este responsável." (FR-001).
2. **Dado** o mesmo responsável, **Quando** vou para BOLETIM, **Então** vejo o título e a mesma
   mensagem (FR-001).
3. **Dado** o mesmo responsável, **Quando** vejo o cabeçalho, **Então** não há linha de aluno, nem
   "TROCAR PERFIL", nem tela de seleção (FR-002).

### História de Usuário 2 - Aluno sem agenda ou sem boletim (Prioridade: P2)

1. **Dado** um aluno sem dias de agenda, **Quando** vejo AGENDA, **Então** vejo a ilustração e
   "Sem aulas neste dia", sem seletor de dia (FR-003).
2. **Dado** um aluno sem boletim, **Quando** vejo BOLETIM, **Então** vejo "Boletim indisponível.",
   sem seletor de ano (FR-004).
3. **Dado** um aluno sem o campo `agenda` ou `boletim` no JSON, **Quando** o app carrega, **Então**
   ele é tratado como lista vazia, sem erro (FR-005).

### História de Usuário 3 - Dados que não carregam (Prioridade: P2)

1. **Dado** que o JSON está fora do formato, **Quando** abro o app, **Então** vejo "Não foi
   possível carregar os dados." no lugar do login, sem o app fechar (FR-006).

### Casos de Borda

- Nota ou faltas ausentes: continuam "-" (004-boletim FR-007).
- Os dados do teste não têm nenhum destes casos: a validação é feita por testes com dados de
  exemplo; o JSON do teste não é alterado.

## Requisitos *(obrigatório)*

- **FR-001**: Responsável sem alunos: AGENDA e BOLETIM DEVEM mostrar, abaixo do título,
  "Nenhum aluno vinculado a este responsável.".
- **FR-002**: Responsável sem alunos: o cabeçalho NÃO DEVE mostrar linha de aluno nem
  "TROCAR PERFIL", e a seleção de aluno NÃO DEVE abrir.
- **FR-003**: Aluno sem dias de agenda: AGENDA DEVE mostrar o estado "Sem aulas neste dia" com a
  ilustração, sem seletor de dia.
- **FR-004**: Aluno sem boletim: BOLETIM DEVE mostrar "Boletim indisponível.", sem seletor de ano.
- **FR-005**: Aluno sem o campo `agenda` ou `boletim` DEVE ser carregado com a lista vazia.
- **FR-006**: JSON fora do formato: o app DEVE mostrar "Não foi possível carregar os dados." no
  lugar do login, sem fechar.
- **FR-007**: Mensagens no estilo do texto "Sem aulas neste dia" (variante `emptyDay`),
  centralizadas, entrando com fade (≤ 400 ms, `ReduceMotion.System`).

## Critérios de Sucesso *(obrigatório)*

- **SC-001**: Nenhum dos casos acima fecha o app ou deixa a tela sem explicação.
- **SC-002**: Cada caso tem teste automatizado.
