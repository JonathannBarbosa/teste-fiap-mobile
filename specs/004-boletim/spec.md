# Especificação da Funcionalidade: Boletim do aluno

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-17

**Status**: Aprovada

**Entrada**: Tela de visualização do boletim (`docs/requisitos.md`, "Telas autenticadas > 2. Tela de
Visualização do boletim dos alunos"), Figma (página "Boletim": "Boletim - Dropdown de ano
fechado", "Boletim - Dropdown de ano aberto", "Boletim - Dropdown de trimestre aberto",
"Boletim - Detalhes das notas e faltas") e campo `boletim` de cada aluno em
`docs/responsaveis.json`.

## Clarifications

### Session 2026-12-19

- Q: Ao rolar o boletim, o cabeçalho e o título ficam fixos ou sobem com o conteúdo? → A: sobem
  com o conteúdo; só o rodapé fica fixo. Vale também para a agenda (003), para as telas serem
  consistentes.
- Q: Ao ir para AGENDA e voltar para BOLETIM, o boletim mantém o ano e o que estava aberto? →
  A: mantém ano, trimestres e disciplinas abertos enquanto o app estiver aberto; volta ao
  estado inicial (ano mais recente, tudo fechado) ao trocar de aluno ou reabrir o app. Não é
  salvo no aparelho.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Ver o boletim do ano (Prioridade: P1)

O responsável abre o boletim e vê o ano, a turma e os trimestres do aluno selecionado.

**Por que esta prioridade**: é o objetivo da tela, exigido pelo teste.

**Teste Independente**: com Rafael selecionado, a tela mostra "7EF - 2025" e os blocos
"1° TRIMESTRE", "2° TRIMESTRE" e "3° TRIMESTRE", todos fechados.

**Cenários de Aceite**:

1. **Dado** que Rafael está selecionado, **Quando** abro o boletim, **Então** vejo o título
   "BOLETIM", o seletor "7EF - 2025" e os três trimestres fechados (FR-001, FR-002, FR-003).

---

### História de Usuário 2 - Ver notas e faltas por disciplina (Prioridade: P1)

O responsável abre um trimestre, vê as disciplinas e abre uma disciplina para ver nota e faltas.

**Por que esta prioridade**: notas e faltas são o conteúdo exigido pelo teste.

**Teste Independente**: abrir "1° TRIMESTRE" e depois "LÍNGUA PORTUGUESA" mostra "Nota: 9,5" e
"Faltas: 0".

**Cenários de Aceite**:

1. **Dado** que vejo os trimestres, **Quando** toco em "1° TRIMESTRE", **Então** o trimestre abre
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
6. **Dado** que abri o 1º trimestre e "LÍNGUA PORTUGUESA", **Quando** vou para AGENDA e volto
   para BOLETIM, **Então** os dois continuam abertos (FR-013).
7. **Dado** que abri trimestres ou disciplinas, **Quando** fecho e reabro o app, **Então** o
   boletim mostra o ano mais recente com tudo fechado (FR-013).
8. **Dado** que um trimestre está aberto, **Quando** o aluno selecionado muda, **Então** vejo o
   ano mais recente do novo aluno com tudo fechado (FR-009; verificável pela interface quando a
   005 der ação a "TROCAR PERFIL").
9. **Dado** que abri o 1º trimestre, **Quando** rolo a tela, **Então** cabeçalho, título e
   trimestres sobem juntos e o rodapé continua visível (FR-010).
10. **Dado** que toco em um trimestre, disciplina ou no seletor de ano, **Quando** ele abre ou
    fecha, **Então** a mudança é animada, e sem animação com "Reduzir movimento" ativo
    (FR-011).

---

### Conformidade visual

1. **Dado** cada um dos quatro frames da página "Boletim" do Figma, **Quando** coloco a tela no
   mesmo estado e comparo lado a lado, **Então** posições, cores, textos e tamanhos batem (FR-012).

---

### História de Usuário 3 - Ver anos anteriores (Prioridade: P3, bônus do teste)

O responsável escolhe outro ano no seletor, quando houver dados.

**Por que esta prioridade**: marcado como bônus no documento do teste.

**Teste Independente**: com Rafael, abrir o seletor mostra "7EF - 2025" e "6EF - 2024"; escolher
2024 mostra os trimestres de 2024.

**Cenários de Aceite**:

1. **Dado** que Rafael está selecionado, **Quando** toco no seletor de ano, **Então** vejo
   "7EF - 2025" e "6EF - 2024" (FR-008).
2. **Dado** que a lista de anos está aberta, **Quando** escolho "6EF - 2024", **Então** a lista
   fecha e vejo os trimestres de 2024 (FR-008).
3. **Dado** que Joana tem apenas 2025, **Quando** vejo o boletim, **Então** o seletor mostra só
   "2EM - 2025" (FR-008).
4. **Dado** que escolhi "6EF - 2024", **Quando** vou para AGENDA e volto para BOLETIM, **Então** o
   seletor continua em "6EF - 2024" (FR-013).

---

### Casos de Borda

- Trimestre com número de disciplinas diferente dos outros (ex.: Bianca tem 11 no 1º trimestre e
  12 nos demais): cada trimestre lista exatamente as disciplinas dos seus dados (FR-004).
- Nota inteira (ex.: 8): exibida com uma casa decimal, "8,0" (FR-006).
- Troca de aluno no cabeçalho: o boletim passa a mostrar o ano mais recente do novo aluno, com os
  trimestres fechados (FR-009).
- Troca de aba: ao ir para AGENDA e voltar, o boletim mostra o mesmo ano e o que estava aberto
  (FR-013).
- Reabrir o app: o boletim começa no ano mais recente, com tudo fechado (FR-013).
- Conteúdo maior que a tela: a tela rola sem cortar conteúdo, levando junto o cabeçalho e o
  título; o rodapé continua visível (FR-010).

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: A tela DEVE exibir o cabeçalho e o rodapé (feature 002) e o título "BOLETIM".
- **FR-002**: Ao abrir, o sistema DEVE exibir o boletim do ano mais recente do aluno
  selecionado (2025 nos dados), com o seletor no formato "<turma> - <ano>" (ex.: "7EF - 2025").
- **FR-003**: O sistema DEVE exibir os trimestres do ano escolhido ("1° TRIMESTRE",
  "2° TRIMESTRE", "3° TRIMESTRE"), inicialmente fechados.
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
- **FR-009**: QUANDO o aluno selecionado mudar, o sistema DEVE exibir o boletim do ano mais
  recente do novo aluno, com os trimestres fechados.
- **FR-010**: O conteúdo DEVE permitir rolagem quando exceder a área visível; cabeçalho,
  título e trimestres rolam juntos e só o rodapé fica fixo. A agenda (003) segue a mesma regra.
- **FR-011**: A abertura e o fechamento do seletor, dos trimestres e das disciplinas DEVEM ser
  animados.
- **FR-012**: A tela DEVE reproduzir o Figma (página "Boletim") nos quatro estados desenhados.
- **FR-013**: O sistema DEVE manter o ano escolhido e os trimestres e disciplinas abertos ao
  alternar entre BOLETIM e AGENDA enquanto o app estiver aberto; esse estado não é salvo no
  aparelho e volta ao inicial ao reabrir o app ou ao trocar de aluno (FR-009).

### Entidades Principais

- **Boletim anual**: ano, turma e trimestres.
- **Trimestre**: número (1 a 3) e disciplinas.
- **Resultado da disciplina**: nome, nota (pode não existir) e faltas (podem não existir).

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: Para 100% das disciplinas de todos os alunos do JSON, nota e faltas exibidas
  correspondem aos dados, ou a "-" quando ausentes.
- **SC-002**: O responsável chega à nota de uma disciplina em no máximo 2 toques a partir da
  tela de boletim.
- **SC-003**: Rafael consegue ver o boletim de 2024 (bônus) em no máximo 2 toques.
- **SC-004**: Abrir e fechar trimestres e disciplinas responde ao toque em até 100 ms.

## Premissas

- "Considerar apenas o 1º trimestre como avaliado" é atendido pelos próprios dados: em 2025, o
  2º e o 3º trimestres não têm notas nem faltas e são exibidos com "-", como no Figma.
- Trimestres e disciplinas abrem de forma independente (vários abertos ao mesmo tempo), como no
  frame "Detalhes das notas e faltas", que mostra dois trimestres e duas disciplinas abertos.
  Comportamento a refinar na validação em emulador.
- Nota com uma casa decimal ("8,0") e anos do mais recente ao mais antigo seguem o Figma.
