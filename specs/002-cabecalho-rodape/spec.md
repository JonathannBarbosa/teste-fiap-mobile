# Especificação da Funcionalidade: Cabeçalho e rodapé das telas autenticadas

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-17

**Status**: Aprovada

**Entrada**: Requisitos gerais das telas autenticadas (`docs/requisitos.md`, seção "Telas
autenticadas > Requisitos gerais"), Figma (frames "Cabeçalho", "Ações" e "Rodapé" nas páginas
"Aulas" e "Boletim") e dados de `docs/responsaveis.json`.

## Clarifications

### Session 2026-12-17

- Q: O que as telas de aulas e boletim mostram entre o cabeçalho e o rodapé enquanto as features
  003 e 004 não existem? → A: só o título ("AGENDA" / "BOLETIM") com o meio vazio; a tela
  provisória do login (research R6 da 001) deixa de ser usada.
- Q: Com mais de um aluno, qual aluno o cabeçalho mostra enquanto a feature 005 não existe? → A:
  provisório: o primeiro aluno da lista; "TROCAR PERFIL" aparece, mas ainda não abre nada.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Saber quem está sendo acompanhado (Prioridade: P1)

Em qualquer tela autenticada, o responsável vê o próprio primeiro nome e os dados do aluno
selecionado.

**Por que esta prioridade**: exigido em todas as telas autenticadas; dá contexto a aulas e boletim.

**Teste Independente**: entrar como Gustavo mostra "Olá, GUSTAVO", "RAFAEL" e
"7EF - RM 12567 - Matutino" no topo da tela de aulas e da tela de boletim.

**Cenários de Aceite**:

1. **Dado** que entrei como Gustavo com Rafael selecionado, **Quando** vejo a tela de aulas,
   **Então** o cabeçalho mostra "Olá, GUSTAVO", "RAFAEL" e "7EF - RM 12567 - Matutino"
   (FR-001, FR-002).
2. **Dado** que estou na tela de boletim, **Quando** observo o topo, **Então** vejo o mesmo
   cabeçalho (FR-001).

---

### História de Usuário 2 - Alternar entre aulas e boletim (Prioridade: P1)

O responsável alterna entre as telas de aulas e boletim pelo rodapé.

**Por que esta prioridade**: é a navegação principal do app.

**Teste Independente**: tocar em "BOLETIM" no rodapé abre o boletim; tocar em "AGENDA" volta às
aulas, com a aba ativa destacada.

**Cenários de Aceite**:

1. **Dado** que estou na tela de aulas, **Quando** toco em "BOLETIM" no rodapé, **Então** vejo a
   tela de boletim e "BOLETIM" fica destacado (FR-005, FR-006).
2. **Dado** que estou na tela de boletim, **Quando** toco em "AGENDA", **Então** vejo a tela de
   aulas e "AGENDA" fica destacado (FR-005, FR-006).

---

### História de Usuário 3 - Trocar de aluno (Prioridade: P2)

O responsável com mais de um aluno acessa a tela de seleção pelo cabeçalho.

**Por que esta prioridade**: exigido pelo teste; só se aplica a quem tem mais de um aluno.

**Teste Independente**: Gustavo (2 alunos) vê "TROCAR PERFIL"; Adelaide (1 aluna) não vê.

**Cenários de Aceite**:

1. **Dado** que entrei como Gustavo, **Quando** vejo o cabeçalho, **Então** existe o botão
   "TROCAR PERFIL" (FR-003).
2. **Dado** que entrei como Adelaide, **Quando** vejo o cabeçalho, **Então** não existe o botão
   "TROCAR PERFIL" (FR-003).
3. **Dado** que vejo "TROCAR PERFIL", **Quando** toco nele, **Então** abre a tela de seleção de
   aluno (FR-003). *Adiado para a feature 005: até lá o botão aparece sem ação (FR-009).*

---

### História de Usuário 4 - Sair do app (Prioridade: P2)

O responsável encerra a sessão pelo cabeçalho.

**Por que esta prioridade**: exigido pelo teste, já que a tela de login é implementada.

**Teste Independente**: tocar em "SAIR" leva à tela de login; reabrir o app mostra o login.

**Cenários de Aceite**:

1. **Dado** que estou autenticado, **Quando** toco em "SAIR", **Então** vejo a tela de login
   (FR-004).
2. **Dado** que saí, **Quando** fecho e reabro o app, **Então** vejo a tela de login (FR-004).

---

### Casos de Borda

- Responsável com um único aluno: esse aluno fica selecionado automaticamente e "TROCAR
  PERFIL" não aparece (FR-003, FR-008).
- Responsável sem alunos vinculados: tratado na feature de seleção de aluno; o cabeçalho não
  exibe a linha do aluno.
- Nomes longos: o texto não sobrepõe os botões do cabeçalho (FR-007).

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: O sistema DEVE exibir o cabeçalho em todas as telas autenticadas que fazem parte
  da navegação do rodapé (aulas e boletim).
- **FR-002**: O cabeçalho DEVE exibir "Olá, " seguido do primeiro nome do responsável em
  maiúsculas, o primeiro nome do aluno selecionado em maiúsculas e a linha
  "<turma> - RM <rm> - <período>".
- **FR-003**: O cabeçalho DEVE exibir o botão "TROCAR PERFIL" somente quando o responsável tiver
  mais de um aluno vinculado; ao ser tocado, DEVE abrir a tela de seleção de aluno.
- **FR-004**: O cabeçalho DEVE exibir o botão "SAIR"; ao ser tocado, o sistema DEVE encerrar a
  sessão e exibir a tela de login.
  (Atualizado pela 009 FR-001 em 2026-12-20: pede confirmação antes de sair.)
- **FR-005**: O sistema DEVE exibir no rodapé a navegação entre "AGENDA" e "BOLETIM", com ícone
  e rótulo, conforme o Figma.
- **FR-006**: O rodapé DEVE destacar a aba da tela atual conforme o Figma.
- **FR-007**: Cabeçalho e rodapé DEVEM reproduzir o Figma (frames "Cabeçalho", "Ações" e
  "Rodapé"), incluindo o logo.
- **FR-008**: QUANDO o responsável tiver exatamente um aluno, o sistema DEVE selecioná-lo
  automaticamente.
- **FR-009**: QUANDO o responsável tiver mais de um aluno e nenhum estiver selecionado, o sistema
  DEVE exibir a tela de seleção de aluno antes das telas de aulas e boletim (fluxo detalhado na
  feature de seleção de aluno). Até a feature 005 existir, o sistema DEVE selecionar
  provisoriamente o primeiro aluno da lista, e "TROCAR PERFIL" (FR-003) DEVE aparecer sem ação.
- **FR-010**: A troca de aba no rodapé e a atualização dos dados do aluno no cabeçalho DEVEM
  ser animadas.
- **FR-011**: O sistema DEVE lembrar o último aluno selecionado por responsável e, ao reabrir o
  app com sessão válida, exibir as telas autenticadas com esse aluno.
- **FR-012**: QUANDO o responsável sair (FR-004), o sistema DEVE apagar a seleção de aluno
  lembrada.
- **FR-013**: Até as features 003 e 004 serem implementadas, as telas de aulas e boletim DEVEM
  exibir apenas o título ("AGENDA" e "BOLETIM", conforme o Figma) entre o cabeçalho e o rodapé.
  Esta feature substitui a tela provisória pós-login (`specs/001-login/research.md` R6).

### Entidades Principais

- **Responsável**: primeiro nome, alunos vinculados.
- **Aluno**: primeiro nome, sobrenome, RM, turma, período.
- **Aluno selecionado**: o aluno cujas informações as telas autenticadas exibem.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: O cabeçalho mostra dados corretos para 100% dos responsáveis e alunos do JSON.
- **SC-002**: "TROCAR PERFIL" aparece para 100% dos responsáveis com mais de um aluno e para
  nenhum com um único aluno.
- **SC-003**: Após "SAIR", 100% das reaberturas do app mostram a tela de login.
- **SC-004**: A troca entre aulas e boletim é percebida como imediata (resposta visual ao toque
  em até 100 ms).

## Premissas

- O Figma desenha o botão "SAIR" em frames separados de "Ações"; ele aparece ao lado de
  "TROCAR PERFIL" (ou sozinho, com um aluno), conforme esses frames.
- Seleção inicial pela tela de seleção (FR-009): o documento diz que a tela "não é necessária"
  com apenas um aluno, o que indica que ela é exibida automaticamente quando há mais de um.
  Decisão aprovada pelo responsável do projeto em 2026-12-17.
- Vários responsáveis no mesmo aparelho: a sessão é de um responsável por vez; a seleção lembrada
  é apagada ao sair (FR-012).
- A tela de seleção de aluno não exibe o cabeçalho nem o rodapé (frame próprio no Figma).
