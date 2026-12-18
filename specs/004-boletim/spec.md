# Feature Specification: Boletim do aluno

**Feature Branch**: `feat/sdd-specs`

**Created**: 2026-12-17

**Status**: Approved

**Input**: Tela de visualização do boletim (`docs/requisitos.md`, "Telas autenticadas > 2. Tela de
Visualização do boletim dos alunos"), Figma (página "Boletim": "Boletim - Dropdown de ano
fechado", "Boletim - Dropdown de ano aberto", "Boletim - Dropdown de trimestre aberto",
"Boletim - Detalhes das notas e faltas") e campo `boletim` de cada aluno em
`docs/responsaveis.json`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver o boletim do ano (Priority: P1)

O responsável abre o boletim e vê o ano, a turma e os trimestres do aluno selecionado.

**Why this priority**: é o objetivo da tela, exigido pelo teste.

**Independent Test**: com Rafael selecionado, a tela mostra "7EF - 2025" e os blocos
"1º TRIMESTRE", "2º TRIMESTRE" e "3º TRIMESTRE", todos fechados.

**Acceptance Scenarios**:

1. **Dado** que Rafael está selecionado, **Quando** abro o boletim, **Então** vejo o título
   "BOLETIM", o seletor "7EF - 2025" e os três trimestres fechados (FR-001, FR-002, FR-003).

---

### User Story 2 - Ver notas e faltas por disciplina (Priority: P1)

O responsável abre um trimestre, vê as disciplinas e abre uma disciplina para ver nota e faltas.

**Why this priority**: notas e faltas são o conteúdo exigido pelo teste.

**Independent Test**: abrir "1º TRIMESTRE" e depois "LÍNGUA PORTUGUESA" mostra "Nota: 9,5" e
"Faltas: 0".

**Acceptance Scenarios**:

1. **Dado** que vejo os trimestres, **Quando** toco em "1º TRIMESTRE", **Então** o trimestre abre
   e lista as disciplinas em maiúsculas, cada uma fechada, e a seta do trimestre inverte
   (FR-004).
2. **Dado** que o 1º trimestre está aberto, **Quando** toco em "LÍNGUA PORTUGUESA", **Então** vejo
   "Nota: 9,5" e "Faltas: 0" (FR-005, FR-006).
3. **Dado** que o 2º trimestre de 2025 está aberto, **Quando** abro uma disciplina, **Então** vejo
   "Nota: -" e "Faltas: -" (FR-007).
4. **Dado** que um trimestre ou disciplina está aberto, **Quando** toco nele de novo, **Então** ele
   fecha (FR-004, FR-005).
5. **Dado** que um trimestre está aberto, **Quando** abro outro trimestre, **Então** os dois ficam
   abertos (FR-004).

---

### User Story 3 - Ver anos anteriores (Priority: P3, bônus do teste)

O responsável escolhe outro ano no seletor, quando houver dados.

**Why this priority**: marcado como bônus no documento do teste.

**Independent Test**: com Rafael, abrir o seletor mostra "7EF - 2025" e "6EF - 2024"; escolher
2024 mostra os trimestres de 2024.

**Acceptance Scenarios**:

1. **Dado** que Rafael está selecionado, **Quando** toco no seletor de ano, **Então** vejo
   "7EF - 2025" e "6EF - 2024" (FR-008).
2. **Dado** que a lista de anos está aberta, **Quando** escolho "6EF - 2024", **Então** a lista
   fecha e vejo os trimestres de 2024 (FR-008).
3. **Dado** que Joana tem apenas 2025, **Quando** vejo o boletim, **Então** o seletor mostra só
   "2EM - 2025" (FR-008).

---

### Edge Cases

- Trimestre com número de disciplinas diferente dos outros (ex.: Bianca tem 11 no 1º trimestre e
  12 nos demais): cada trimestre lista exatamente as disciplinas dos seus dados (FR-004).
- Nota inteira (ex.: 8): exibida com uma casa decimal, "8,0" (FR-006).
- Troca de aluno no cabeçalho: o boletim passa a mostrar o ano mais recente do novo aluno, com os
  trimestres fechados (FR-009).
- Conteúdo maior que a tela: a tela rola sem cortar conteúdo (FR-010).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A tela DEVE exibir o cabeçalho e o rodapé (feature 002) e o título "BOLETIM".
- **FR-002**: Ao abrir, o sistema DEVE exibir o boletim de 2025 do aluno selecionado, com o
  seletor no formato "<turma> - <ano>" (ex.: "7EF - 2025").
- **FR-003**: O sistema DEVE exibir os trimestres do ano escolhido ("1º TRIMESTRE",
  "2º TRIMESTRE", "3º TRIMESTRE"), inicialmente fechados.
- **FR-004**: Ao tocar em um trimestre, o sistema DEVE abri-lo ou fechá-lo, invertendo a seta;
  aberto, DEVE listar o nome de cada disciplina dos dados em maiúsculas. Vários trimestres
  podem ficar abertos ao mesmo tempo.
- **FR-005**: Ao tocar em uma disciplina, o sistema DEVE abri-la ou fechá-la, invertendo a seta;
  aberta, DEVE exibir "Nota:" e "Faltas:" com os valores.
- **FR-006**: A nota DEVE ser exibida com vírgula decimal e uma casa (ex.: "9,5", "8,0"); as
  faltas como número inteiro.
- **FR-007**: QUANDO a nota ou as faltas não estiverem disponíveis nos dados, o sistema DEVE
  exibir "-".
- **FR-008**: O seletor de ano DEVE listar os anos disponíveis do aluno no formato
  "<turma> - <ano>", do mais recente ao mais antigo; ao escolher um ano, DEVE fechar a lista e
  exibir os trimestres desse ano.
- **FR-009**: QUANDO o aluno selecionado mudar, o sistema DEVE exibir o boletim de 2025 do novo
  aluno, com os trimestres fechados.
- **FR-010**: O conteúdo DEVE permitir rolagem quando exceder a área visível.
- **FR-011**: A abertura e o fechamento do seletor, dos trimestres e das disciplinas DEVEM ser
  animados.
- **FR-012**: A tela DEVE reproduzir o Figma (página "Boletim") nos quatro estados desenhados.

### Key Entities

- **Boletim anual**: ano, turma e trimestres.
- **Trimestre**: número (1 a 3) e disciplinas.
- **Resultado da disciplina**: nome, nota (pode não existir) e faltas (podem não existir).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Para 100% das disciplinas de todos os alunos do JSON, nota e faltas exibidas
  correspondem aos dados, ou a "-" quando ausentes.
- **SC-002**: O responsável chega à nota de uma disciplina em no máximo 2 toques a partir da
  tela de boletim.
- **SC-003**: Rafael consegue ver o boletim de 2024 (bônus) em no máximo 2 toques.
- **SC-004**: Abrir e fechar trimestres e disciplinas responde ao toque em até 100 ms.

## Assumptions

- "Considerar apenas o 1º trimestre como avaliado" é atendido pelos próprios dados: em 2025, o
  2º e o 3º trimestres não têm notas nem faltas e são exibidos com "-", como no Figma.
- Trimestres e disciplinas abrem de forma independente (vários abertos ao mesmo tempo), como no
  frame "Detalhes das notas e faltas", que mostra dois trimestres e duas disciplinas abertos.
  Comportamento a refinar na validação em emulador.
- Nota com uma casa decimal ("8,0") e anos do mais recente ao mais antigo seguem o Figma.
