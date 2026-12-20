# Especificação da Funcionalidade: Dados e login pelo Firebase

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-19

**Status**: Rascunho

**Entrada**: extra do teste: "Usar Firebase ou API própria ao invés de usar o JSON. Caso use,
deixar um passo a passo detalhado no README de como configurar a ferramenta, e no caso do
Firebase, pode usar e-mail ao invés de CPF como método de login." (`docs/requisitos.md`).
Comparação das opções: artefato "Dados do FIAP School".

## Clarifications

### Session 2026-12-19

- Q: Firebase ou API própria? → A: Firebase.
- Q: Login por e-mail ou CPF? → A: e-mail, como o PDF permite. O JSON não tem e-mail: os e-mails
  dos responsáveis são criados só no seed do Firebase (o JSON do teste não é alterado).
- Q: Projeto Firebase? → A: o responsável do projeto cria e passa a configuração; ela fica num
  `.env` local, fora do git.
- Q: Permitir os dois tipos de login? → A: sim, CPF e e-mail, escolhidos por um seletor
  "CPF | E-MAIL" acima do campo (acréscimo ao Figma autorizado pelo dono do projeto). Por
  segurança, sem consulta CPF → e-mail antes do login: cada responsável tem duas contas no Auth
  (o e-mail dele e um e-mail interno derivado do CPF), com a mesma senha e os mesmos dados.
- Q: Reforços de segurança? → A: cadastro público desligado no Auth e Firestore só leitura para
  o app; quem grava é só o seed, com credencial de administrador local.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entrar com e-mail (Prioridade: P1)

**Teste Independente**: com o Firebase configurado, Gustavo entra com o e-mail do seed e a senha
123456 e vê a agenda de seu aluno.

1. **Dado** o app com Firebase, **Quando** abro o login, **Então** o primeiro campo é "E-MAIL", com
   teclado de e-mail e sem máscara, no lugar e no estilo do campo CPF do Figma (FR-001).
2. **Dado** o e-mail e a senha corretos, **Quando** toco em "FAZER LOGIN", **Então** entro e vejo
   os dados vindos do Firestore (FR-002, FR-003).
3. **Dado** e-mail ou senha errados, **Quando** toco em "FAZER LOGIN", **Então** vejo a mesma
   mensagem de erro do Figma: "Usuário ou senha inválida. Pode tentar novamente?" (FR-004).
4. **Dado** que entrei, **Quando** fecho e reabro o app, **Então** continuo dentro (FR-005).
5. **Dado** que estou dentro, **Quando** toco em "SAIR", **Então** a sessão do Firebase é encerrada
   e volto ao login (FR-005).

### História de Usuário 2 - Configurar o Firebase pelo README (Prioridade: P1)

**Teste Independente**: seguindo só o README, uma pessoa cria o projeto, roda o seed e entra no app.

1. **Dado** um projeto Firebase novo, **Quando** sigo o passo a passo do README, **Então** em
   poucos minutos o login por e-mail funciona (FR-006, FR-007).

### História de Usuário 3 - Sem rede (Prioridade: P2)

1. **Dado** o app com Firebase e sem internet, **Quando** tento entrar, **Então** vejo uma mensagem
   de falha de conexão, sem o app fechar (FR-008).

### Casos de Borda

- Firebase não configurado (sem `.env`): ver pendência P1 do plano.
- Responsável no Auth sem documento no Firestore: tratado como "Nenhum aluno vinculado"
  (007 FR-001).

## Requisitos *(obrigatório)*

- **FR-001**: Com Firebase, o login DEVE aceitar CPF e senha ou e-mail e senha. Um seletor
  "CPF | E-MAIL" acima do campo escolhe o tipo (CPF por padrão, como no Figma). No tipo e-mail, o
  campo fica na mesma posição e estilo, sem máscara, com teclado de e-mail. Sem Firebase, só CPF
  e o seletor não aparece.
- **FR-002**: A autenticação DEVE usar o Firebase Authentication (e-mail e senha).
- **FR-003**: Responsável, alunos, agenda e boletim DEVEM vir do Cloud Firestore, no mesmo formato
  do JSON do teste, e passar pela mesma validação.
- **FR-004**: Credenciais inválidas DEVEM mostrar a mensagem de erro do Figma.
- **FR-005**: A sessão DEVE persistir entre aberturas e ser encerrada por "SAIR".
- **FR-006**: Um script de seed DEVE criar no Firebase os responsáveis (com os e-mails definidos
  na spec) e seus dados a partir do `docs/responsaveis.json`.
- **FR-007**: O README DEVE ter um passo a passo detalhado para criar o projeto, ativar o login
  por e-mail, criar o Firestore, preencher o `.env` e rodar o seed.
- **FR-008**: Falha de rede DEVE mostrar uma mensagem, sem o app fechar.
- **FR-009**: As regras do Firestore DEVEM deixar cada responsável ler só os próprios dados.
- **FR-010**: Configuração do Firebase só no `.env`, que NÃO DEVE ir para o git.
- **FR-011**: O login por CPF NÃO DEVE consultar dado algum antes de autenticar: o CPF vira o
  e-mail interno `<cpf>@cpf.fiapschool.app` e entra no Firebase Auth com a senha digitada.
- **FR-012**: O app NÃO DEVE gravar no Firestore (regras só leitura) e o cadastro público de
  contas DEVE ficar desligado; o seed usa credencial de administrador que fica só na máquina local.

## Critérios de Sucesso *(obrigatório)*

- **SC-001**: Seguindo o README, o login por e-mail funciona num projeto novo em até 15 minutos.
- **SC-002**: Nenhuma credencial ou configuração do Firebase no repositório.

## Premissas

- E-mails do seed (a aprovar): `gustavo@example.com` e `adelaide@example.com`. A senha das contas
  do Firebase não é a do JSON: vem de `.senhas-firebase.json`, fora do git (research R9). `example.com` é reservado para exemplos (RFC 2606).
- SDK JavaScript do Firebase (sem módulo nativo), compatível com o SPM do iOS.
