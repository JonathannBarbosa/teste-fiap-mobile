# Feature Specification: Agenda de aulas do aluno

**Feature Branch**: `feat/sdd-specs`

**Created**: 2026-12-17

**Status**: Approved

**Input**: Tela de visualização das aulas (`docs/requisitos.md`, "Telas autenticadas > 1. Tela de
Visualização das aulas dos alunos"), Figma (página "Aulas": "Aulas - Sem aulas",
"Aulas - Dropdown com dias", "Aulas - Lista de aulas") e campo `agenda` de cada aluno em
`docs/responsaveis.json`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver as aulas de um dia (Priority: P1)

O responsável abre a agenda e vê as aulas do aluno selecionado em um dia, com horário e
disciplina.

**Why this priority**: é o objetivo principal da tela, exigido pelo teste.

**Independent Test**: com Rafael selecionado e o dia 17 de março escolhido, a lista mostra as 6
aulas do dia, começando por "07:15 - 08:00" e "Matemática I".

**Acceptance Scenarios**:

1. **Dado** que Rafael está selecionado e o dia "17 de março, segunda-feira" está escolhido,
   **Quando** vejo a agenda, **Então** cada aula mostra o horário de início e término (ex.:
   "07:15 - 08:00") e a disciplina (ex.: "Matemática I"), na ordem dos dados (FR-002, FR-003).
2. **Dado** que abro a agenda, **Quando** a tela aparece, **Então** o título "AGENDA" é exibido
   abaixo do cabeçalho (FR-001).

---

### User Story 2 - Navegar entre os dias da semana (Priority: P1)

O responsável escolhe outro dia da semana para ver as aulas daquele dia.

**Why this priority**: exigido pelo teste.

**Independent Test**: abrir o seletor de dias, escolher "18 de março, terça-feira" e ver as
aulas desse dia.

**Acceptance Scenarios**:

1. **Dado** que estou na agenda, **Quando** toco no seletor de dias, **Então** ele abre a lista
   dos 7 dias da semana no formato "16 de março, domingo" e a seta muda de direção (FR-004,
   FR-005).
2. **Dado** que a lista de dias está aberta, **Quando** escolho "18 de março, terça-feira",
   **Então** a lista fecha, o seletor mostra o dia escolhido e vejo as aulas desse dia (FR-006).
3. **Dado** que a lista de dias está aberta, **Quando** toco no seletor de novo, **Então** a
   lista fecha sem mudar o dia (FR-006).

---

### User Story 3 - Dia sem aulas (Priority: P2)

O responsável escolhe um dia sem aulas e recebe uma indicação clara.

**Why this priority**: estado desenhado no Figma; domingo e sábado não têm aulas nos dados.

**Independent Test**: escolher "16 de março, domingo" mostra a ilustração e "Sem aulas neste
dia".

**Acceptance Scenarios**:

1. **Dado** que escolhi um dia sem aulas, **Quando** vejo a agenda, **Então** vejo a ilustração
   e o texto "Sem aulas neste dia" (FR-007).

---

### Edge Cases

- Troca de aluno no cabeçalho: a agenda passa a mostrar as aulas do novo aluno, a partir do dia
  inicial (FR-008).
- Lista de aulas maior que a tela: a lista rola sem cortar conteúdo (FR-009).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A tela DEVE exibir o cabeçalho e o rodapé (feature 002) e o título "AGENDA".
- **FR-002**: O sistema DEVE exibir as aulas do aluno selecionado para o dia escolhido.
- **FR-003**: Cada aula DEVE exibir o horário de início e término no formato "HH:MM - HH:MM" e
  o nome da disciplina, na ordem dos dados.
- **FR-004**: O sistema DEVE exibir um seletor com o dia escolhido no formato
  "<dia> de <mês>, <dia da semana>" (ex.: "17 de março, segunda-feira").
- **FR-005**: Ao tocar no seletor, o sistema DEVE exibir a lista dos dias disponíveis na agenda
  do aluno, no mesmo formato, e inverter a seta do seletor.
- **FR-006**: Ao escolher um dia, o sistema DEVE fechar a lista e exibir as aulas desse dia;
  tocar no seletor com a lista aberta DEVE fechá-la sem alterar o dia.
- **FR-007**: QUANDO o dia escolhido não tiver aulas, o sistema DEVE exibir a ilustração e o
  texto "Sem aulas neste dia" conforme o Figma.
- **FR-008**: QUANDO o aluno selecionado mudar, o sistema DEVE exibir a agenda do novo aluno a
  partir do dia inicial.
- **FR-009**: A lista de aulas DEVE permitir rolagem quando exceder a área visível.
- **FR-010**: A abertura e o fechamento do seletor, a troca de dia e o estado sem aulas DEVEM ser
  animados.
- **FR-011**: A tela DEVE reproduzir o Figma (página "Aulas") nos três estados: sem aulas, seletor
  aberto e lista de aulas.

### Key Entities

- **Dia da agenda**: data (ano, mês, dia) e lista de aulas.
- **Aula**: horário (início e término) e disciplina.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Para 100% dos dias de todos os alunos do JSON, a tela mostra exatamente as aulas
  dos dados, ou o estado sem aulas.
- **SC-002**: O responsável troca de dia em no máximo 2 toques.
- **SC-003**: 100% das datas aparecem no formato do Figma, em português.
- **SC-004**: A lista de aulas aparece em até 300 ms após a escolha do dia.

## Assumptions

- Dia inicial: "16 de março, domingo", o primeiro dia da agenda nos dados, exatamente como no
  frame "Aulas - Sem aulas" do Figma (aprovado em 2026-12-17).
- Os dias exibidos no seletor são os presentes nos dados, em ordem cronológica.
- O horário vem dos dados no formato "HH:MM - HH:MM" e é exibido como está.
