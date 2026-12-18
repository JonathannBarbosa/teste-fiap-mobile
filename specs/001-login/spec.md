# Especificação da Funcionalidade: Login do responsável

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-17

**Status**: Aprovada

**Entrada**: Tela de autenticação do responsável com CPF e senha, conforme o documento do teste
(`docs/requisitos.md`, seção "Telas não autenticadas"), o Figma (página "Login") e os dados de
`docs/responsaveis.json`.

## Clarifications

### Session 2026-12-17

- Q: Por quanto tempo o estado "carregando" deve aparecer, já que os dados são locais? → A: atraso
  simulado de cerca de 1 segundo, aplicado só na camada de dados.
- Q: No estado "carregando", o botão mostra um indicador ou fica vazio? → A: pendente; decisão
  adiada pelo responsável do projeto.
- Q: Com o teclado aberto, o botão "FAZER LOGIN" sobe acima dele? → A: sim; e no teclado,
  "próximo" no CPF leva à senha e "entrar" na senha faz o login quando o botão está habilitado.
- Q: Como avançar do CPF para a senha, se o teclado numérico do iOS não tem "próximo"? → A: o
  foco passa sozinho para a senha ao completar 11 dígitos, nas duas plataformas.
- Q: A senha aparece com asteriscos, como no Figma, ou com os pontos nativos? → A: asteriscos
  (`*`), um por caractere, como no Figma.
- Q: O campo senha tem a opção de ver a senha digitada? → A: sim, com um ícone de olho à direita
  do campo; extra fora do Figma e do documento do teste, aprovado pelo responsável do projeto em
  2026-12-17 (`docs/adr/0002-visualizar-senha.md`).

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entrar com CPF e senha (Prioridade: P1)

O responsável informa o CPF e a senha cadastrados e acessa o app. Ao entrar, vê a tela de aulas.

**Por que esta prioridade**: sem autenticação nenhuma outra tela é acessível.

**Teste Independente**: com o CPF `969.294.560-04` e a senha do responsável Gustavo no JSON,
tocar em "FAZER LOGIN" leva à tela de aulas.

**Cenários de Aceite**:

1. **Dado** que estou na tela de login, **Quando** digito `96929456004` no campo CPF, **Então**
   o campo exibe `969.294.560-04` (FR-002).
2. **Dado** que preenchi um CPF e uma senha válidos, **Quando** toco em "FAZER LOGIN", **Então**
   o botão entra em estado de carregamento e, em seguida, vejo a tela de aulas, ou a seleção de
   aluno se eu tiver mais de um (FR-001, FR-005, FR-007).
3. **Dado** que preenchi apenas o CPF, **Quando** observo o botão "FAZER LOGIN", **Então** ele
   está desabilitado (FR-004).
4. **Dado** que digito a senha, **Quando** observo o campo, **Então** os caracteres aparecem
   ocultos (FR-003).
5. **Dado** que digitei a senha, **Quando** toco no ícone de olho, **Então** vejo a senha em
   texto; **Quando** toco de novo, **Então** ela volta a aparecer como asteriscos (FR-016).
6. **Dado** que o teclado está aberto, **Quando** observo a tela, **Então** o botão "FAZER LOGIN"
   aparece logo acima do teclado (FR-015).
7. **Dado** que preenchi CPF e senha válidos, **Quando** toco em "entrar" no teclado com o
   cursor na senha, **Então** o login começa como se eu tivesse tocado no botão (FR-015).

---

### História de Usuário 2 - Credenciais inválidas (Prioridade: P1)

O responsável erra o CPF ou a senha e recebe uma mensagem clara para tentar de novo.

**Por que esta prioridade**: exigido pelo documento do teste e essencial para a segurança do acesso.

**Teste Independente**: tocar em "FAZER LOGIN" com uma senha errada exibe a mensagem de erro e
mantém a tela de login.

**Cenários de Aceite**:

1. **Dado** um CPF cadastrado e uma senha incorreta, **Quando** toco em "FAZER LOGIN",
   **Então** vejo "Usuário ou senha inválida. Pode tentar novamente?" e continuo na tela de
   login (FR-006).
2. **Dado** um CPF não cadastrado, **Quando** toco em "FAZER LOGIN", **Então** vejo a mesma
   mensagem, sem indicação de qual campo está errado (FR-006).
3. **Dado** que a mensagem de erro está visível, **Quando** altero o CPF ou a senha, **Então**
   a mensagem deixa de ser exibida (FR-008).

---

### História de Usuário 3 - Manter o acesso ao reabrir o app (Prioridade: P2)

O responsável que já entrou não precisa digitar as credenciais de novo ao reabrir o app.

**Por que esta prioridade**: exigido pelo documento do teste; depende da História de Usuário 1.

**Teste Independente**: entrar, fechar o app por completo e abri-lo de novo leva direto à tela de
aulas.

**Cenários de Aceite**:

1. **Dado** que entrei no app, **Quando** fecho e reabro o app, **Então** vejo a tela de aulas
   em vez da tela de login (FR-009).
2. **Dado** que não há sessão salva, **Quando** abro o app, **Então** vejo a tela de login
   (FR-009).

---

### Casos de Borda

- CPF com menos de 11 dígitos: o botão permanece desabilitado (FR-004).
- CPF com 11 dígitos e dígitos verificadores inválidos (ex.: `111.111.111-11`): exibe a mensagem
  de erro (FR-014, FR-006).
- Caracteres não numéricos digitados no CPF são descartados (FR-002).
- Toques repetidos em "FAZER LOGIN" durante o carregamento não disparam novas tentativas (FR-005).
- Sessão salva que aponta para um responsável que não existe mais nos dados: a sessão é
  descartada e a tela de login é exibida (FR-009).

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: O sistema DEVE autenticar o responsável pela combinação de CPF e senha
  presentes nos dados fornecidos.
- **FR-002**: O sistema DEVE aplicar ao campo CPF a máscara `XXX.XXX.XXX-XX`, aceitando apenas
  dígitos e no máximo 11.
- **FR-014**: O sistema DEVE validar os dígitos verificadores do CPF antes de consultar as
  credenciais; CPF com dígitos verificadores inválidos DEVE resultar na mesma mensagem de erro
  do FR-006.
- **FR-003**: O sistema DEVE ocultar os caracteres digitados no campo senha, exibindo um `*`
  por caractere, como no Figma.
- **FR-004**: O sistema DEVE manter o botão "FAZER LOGIN" desabilitado até que o CPF tenha 11
  dígitos e a senha não esteja vazia, com o aspecto visual de cada estado conforme o Figma.
- **FR-005**: QUANDO o responsável tocar em "FAZER LOGIN", o sistema DEVE exibir o estado de
  carregamento no botão e ignorar novos toques até a conclusão. A verificação das credenciais
  DEVE levar cerca de 1 segundo (atraso simulado na camada de dados), para que o estado de
  carregamento seja visível. O visual do carregamento no botão (indicador ou botão vazio, como
  no Figma) está pendente de decisão.
- **FR-006**: QUANDO as credenciais forem inválidas, o sistema DEVE exibir exatamente
  "Usuário ou senha inválida. Pode tentar novamente?", sem indicar qual campo está incorreto.
- **FR-007**: QUANDO as credenciais forem válidas, o sistema DEVE abrir a tela de aulas; se o
  responsável tiver mais de um aluno, DEVE abrir antes a tela de seleção de aluno (feature 002,
  FR-009).
- **FR-008**: QUANDO o responsável alterar o CPF ou a senha, o sistema DEVE ocultar a
  mensagem de erro.
- **FR-009**: O sistema DEVE manter o responsável autenticado ao fechar e reabrir o app e,
  havendo sessão válida, abrir na tela de aulas em vez da tela de login.
- **FR-010**: O sistema NÃO DEVE armazenar a senha após a autenticação nem exibi-la em
  registros ou mensagens.
- **FR-011**: A tela NÃO DEVE conter links de recuperação de senha ou de cadastro.
- **FR-012**: A tela DEVE conter animações na entrada dos elementos e nas mudanças de estado
  (botão habilitado, carregamento e mensagem de erro).
- **FR-013**: A tela DEVE reproduzir o Figma (página "Login"), nos estados: inicial, CPF com
  máscara, senha preenchida e botão ativado, carregando e feedback de erro.
- **FR-015**: Com o teclado aberto, o botão "FAZER LOGIN" DEVE ficar visível logo acima do
  teclado. Ao completar 11 dígitos no CPF, o cursor DEVE ir para o campo senha (e, onde o
  teclado tiver a tecla "próximo", ela DEVE fazer o mesmo); a tecla "entrar"
  no campo senha DEVE iniciar o login quando o botão estiver habilitado (sem efeito quando
  desabilitado).
- **FR-016**: O campo senha DEVE ter, à direita, um ícone de olho que alterna entre exibir a
  senha em texto e ocultá-la com asteriscos. A senha DEVE começar oculta sempre que a tela de
  login for aberta. O ícone DEVE informar o estado à acessibilidade ("Mostrar senha" /
  "Ocultar senha").

### Entidades Principais

- **Responsável**: pessoa que acessa o app. Atributos usados: CPF (11 dígitos), senha,
  primeiro nome, sobrenome, alunos vinculados.
- **Sessão**: registro de que um responsável está autenticado. Contém apenas a identificação
  do responsável, nunca a senha.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: 100% dos responsáveis do JSON conseguem entrar com o próprio CPF e senha.
- **SC-002**: 100% das tentativas com CPF ou senha incorretos exibem a mensagem de erro e
  permanecem na tela de login.
- **SC-003**: Após entrar, reabrir o app leva à tela de aulas em 100% das vezes, sem pedir
  credenciais.
- **SC-004**: A tela de login fica pronta para digitação em até 1 segundo após a abertura do
  app em um dispositivo de referência.
- **SC-005**: Todos os 5 estados do Figma podem ser reproduzidos e conferidos lado a lado com
  os frames correspondentes.

## Premissas

- Os dados de responsáveis vêm de `docs/responsaveis.json`; o CPF é comparado apenas pelos
  dígitos.
- O botão fica habilitado com CPF de 11 dígitos e senha não vazia; o documento não define
  regra de tamanho para a senha.
- A mensagem de erro some ao editar os campos; o Figma mostra apenas o estado com erro
  visível.
- A sessão termina somente pelo botão "SAIR" (especificado na feature de cabeçalho).
- Até as features 002, 003 e 005 existirem, o destino de FR-007, FR-009 e SC-003 é a tela
  provisória com "SAIR" provisório (`docs/adr/0001-destino-provisorio-pos-login.md`, aprovado
  em 2026-12-17). Esses requisitos são cumpridos por completo quando as telas de aulas e de
  seleção de aluno entrarem.
- Os CPFs do JSON passam na validação de dígitos verificadores (conferido); um CPF válido mas
  inexistente nos dados é tratado como credencial inválida.
