# Especificação da Funcionalidade: Seleção do aluno

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-17

**Status**: Rascunho

**Entrada**: Figma (página "Mudança de Aluno", frame "Mudança de aluno"), tela de escolha dos
alunos (`docs/requisitos.md`, "Telas autenticadas > 3. Tela de Escolha dos alunos do
responsável") e campo `alunos` em `docs/responsaveis.json`.

## Clarifications

### Session 2026-12-19

- Q: Quando a tela abre logo após o login (sem tela autenticada anterior), o que "FECHAR" faz?
  → A: "FECHAR" não aparece nesse caso; o responsável precisa escolher um aluno. No Android, o
  voltar do sistema nessa tela encerra a sessão e leva ao login (equivale a "SAIR"). Aberta por
  "TROCAR PERFIL", "FECHAR" aparece e o voltar do Android equivale a "FECHAR".

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Escolher o aluno a acompanhar (Prioridade: P1)

O responsável com mais de um aluno vê a lista e escolhe qual aluno quer visualizar.

**Por que esta prioridade**: sem a escolha, as telas de aulas e boletim não sabem qual aluno mostrar.

**Teste Independente**: como Gustavo, a tela lista "RAFAEL DA SILVA" e "JOANA DA SILVA"; escolher
Joana faz o cabeçalho mostrar "JOANA" e "2EM - RM 12568 - Matutino".

**Cenários de Aceite**:

1. **Dado** que entrei como Gustavo, **Quando** a tela de seleção aparece, **Então** vejo o texto
   "Escolha o perfil que você quer visualizar" e um cartão por aluno com o nome completo em
   maiúsculas e a linha "<turma> - RM <rm> - <período>" (FR-001, FR-002).
2. **Dado** que vejo a lista, **Quando** toco no cartão de Joana, **Então** Joana passa a ser o
   aluno selecionado e volto à tela anterior (FR-004, FR-005).
3. **Dado** que Rafael está selecionado, **Quando** abro a tela, **Então** o cartão de Rafael
   aparece destacado conforme o Figma (FR-003).
4. **Dado** que a tela está aberta, **Quando** olho para ela, **Então** não vejo cabeçalho nem
   rodapé AGENDA / BOLETIM (FR-009).
5. **Dado** que abro ou fecho a tela, **Quando** ela entra ou sai, **Então** a tela e os cartões
   aparecem com animação; com "Reduzir movimento" ativo, sem animação (FR-010).

---

### História de Usuário 2 - Fechar sem trocar (Prioridade: P2)

O responsável abre a tela pelo cabeçalho e decide não trocar de aluno.

**Por que esta prioridade**: elemento presente no Figma ("FECHAR").

**Teste Independente**: abrir pela opção "TROCAR PERFIL" e tocar em "FECHAR" volta à tela anterior
com o mesmo aluno.

**Cenários de Aceite**:

1. **Dado** que abri a tela por "TROCAR PERFIL" na agenda, **Quando** toco em "FECHAR",
   **Então** volto à agenda com o mesmo aluno selecionado (FR-006).
2. **Dado** que abri a tela por "TROCAR PERFIL" no Android, **Quando** uso o voltar do sistema,
   **Então** o efeito é o mesmo de "FECHAR" (FR-006).

---

### História de Usuário 3 - Seleção após o login (Prioridade: P1)

O responsável com mais de um aluno escolhe o aluno logo depois de entrar.

**Por que esta prioridade**: fluxo aprovado na feature 002 (FR-009).

**Teste Independente**: entrar como Gustavo sem seleção lembrada abre esta tela; escolher Rafael
abre a agenda.

**Cenários de Aceite**:

1. **Dado** que entrei como Gustavo sem aluno lembrado, **Quando** o login termina, **Então** vejo
   a tela de seleção (FR-007).
2. **Dado** que estou na seleção após o login, **Quando** escolho Rafael, **Então** vejo a agenda
   de Rafael (FR-007).
3. **Dado** que entrei como Adelaide (uma aluna), **Quando** o login termina, **Então** vejo a
   agenda de Bianca, sem passar por esta tela (FR-008).
4. **Dado** que estou na seleção após o login, **Quando** vejo a tela, **Então** "FECHAR" não
   aparece e nenhum cartão está destacado (FR-012).
5. **Dado** que estou na seleção após o login no Android, **Quando** uso o voltar do sistema,
   **Então** a sessão é encerrada e vejo o login (FR-013).

---

### Conformidade visual

1. **Dado** a tela aberta por "TROCAR PERFIL" no simulador, **Quando** comparo com o frame
   "Mudança de aluno" do Figma (`docs/figma/mudanca-aluno.png`), **Então** posições, tamanhos,
   cores e textos batem (FR-011).

---

### Casos de Borda

- Responsável sem alunos vinculados: não há dados no JSON para esse caso nem tela no Figma; fica
  fora do escopo atual (sugestão opcional do teste, sujeita a decisão registrada).

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: A tela DEVE exibir "FECHAR" (exceto no caso de FR-012) com o ícone de fechar e o texto "Escolha o perfil que
  você quer visualizar", conforme o Figma.
- **FR-002**: A tela DEVE listar um cartão por aluno vinculado, com o nome completo (primeiro
  nome e sobrenome) em maiúsculas e a linha "<turma> - RM <rm> - <período>".
- **FR-003**: O cartão do aluno selecionado DEVE ser destacado conforme o Figma.
- **FR-004**: Ao tocar em um cartão, o sistema DEVE tornar esse aluno o selecionado e lembrar a
  escolha (feature 002, FR-011).
- **FR-005**: Após a escolha, o sistema DEVE voltar à tela em que o responsável estava.
- **FR-006**: Ao tocar em "FECHAR", o sistema DEVE voltar à tela anterior sem alterar o aluno
  selecionado.
- **FR-007**: QUANDO a tela for aberta logo após o login, a escolha DEVE levar à agenda.
- **FR-008**: O sistema NÃO DEVE exibir esta tela quando o responsável tiver apenas um aluno.
- **FR-009**: A tela NÃO DEVE fazer parte da navegação do rodapé e NÃO DEVE exibir cabeçalho nem
  rodapé.
- **FR-010**: A entrada e a saída da tela e a lista de cartões DEVEM ser animadas.
- **FR-011**: A tela DEVE reproduzir o Figma (frame "Mudança de aluno").
- **FR-012**: QUANDO a tela for aberta logo após o login, "FECHAR" NÃO DEVE aparecer e nenhum
  cartão DEVE estar destacado (ainda não há aluno selecionado).
- **FR-013**: QUANDO a tela for aberta logo após o login, o voltar do sistema no Android DEVE
  encerrar a sessão e levar ao login, como "SAIR" (feature 002, FR-004). Aberta por
  "TROCAR PERFIL", o voltar do sistema DEVE equivaler a "FECHAR".
  (Atualizado pela 009 FR-002 em 2026-12-20: pede confirmação antes de sair.)

### Entidades Principais

- **Aluno**: primeiro nome, sobrenome, RM, turma, período.
- **Aluno selecionado**: definido nesta tela e lembrado por responsável.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: A lista mostra 100% dos alunos vinculados ao responsável no JSON, com dados
  corretos.
- **SC-002**: Trocar de aluno leva no máximo 2 toques a partir de aulas ou boletim.
- **SC-003**: Após a escolha, aulas e boletim mostram os dados do novo aluno em 100% dos casos.

## Premissas

- Após o login, "FECHAR" é escondido (FR-012); o Figma mostra só a tela aberta por
  "TROCAR PERFIL". Decisão de 2026-12-19 (Clarifications).
- Destaque do cartão selecionado: borda conforme o Figma, onde o cartão de Rafael aparece
  destacado.
