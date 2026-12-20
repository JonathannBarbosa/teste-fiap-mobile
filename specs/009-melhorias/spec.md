# Especificação da Funcionalidade: Melhorias de uso (saída segura, atualizar, tentar novamente)

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-20

**Status**: Aprovada (2026-12-20)

**Entrada**: propostas 1, 3, 5, "tocar na aba ativa volta ao topo" e "fechar a lista de dias" "leitura completa da disciplina", "rolar até o conteúdo aberto" e "anunciar a troca de aluno" do artefato de melhorias
(https://claude.ai/artifact/VamepBkT7Mf9WRxCAxxFKa), escolhidas pelo responsável do projeto em
2026-12-20. Sem mudar cores nem layout do Figma; o que o Figma não tem usa componentes nativos.

## Clarifications

### Session 2026-12-20

- Q: Como proteger o SAIR e o voltar do Android? → A: alerta nativo "Sair da conta?" com
  "Cancelar" e "Sair" no SAIR do cabeçalho e no voltar da seleção após o login. Nas abas, o voltar
  do Android no BOLETIM vai para a AGENDA; na AGENDA segue o padrão do sistema (fecha o app, sem
  logout).
- Q: Se a atualização por puxar falhar? → A: mantém os dados na tela e mostra o alerta nativo
  "Não foi possível atualizar. Tente novamente."
- Q: Onde fica o "TENTAR NOVAMENTE"? → A: (1) ErrorBoundary em volta do app, com a tela de erro e
  o botão, que remonta o app; (2) modo Firebase: falha de rede ao reabrir o app com sessão mostra a
  mesma tela com o botão, em vez de cair no login.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Sair só quando quero (Prioridade: P1)

1. **Dado** que estou nas abas, **Quando** toco em SAIR, **Então** vejo "Sair da conta?"; em
   "Cancelar" continuo logado; em "Sair" volto ao login (FR-001).
2. **Dado** a seleção de aluno logo após o login, **Quando** uso o voltar do Android, **Então** vejo
   o mesmo alerta (FR-002).
3. **Dado** que estou no BOLETIM, **Quando** uso o voltar do Android, **Então** vou para a AGENDA,
   sem sair (FR-003).
4. **Dado** que estou na AGENDA, **Quando** uso o voltar do Android, **Então** o sistema fecha o app
   e a sessão continua (FR-003).

### História de Usuário 2 - Puxar para atualizar no Firebase (Prioridade: P2)

1. **Dado** o modo Firebase, **Quando** puxo a AGENDA ou o BOLETIM para baixo, **Então** vejo o
   indicador nativo e os dados são relidos do Firestore (FR-004).
2. **Dado** que a leitura falha, **Quando** o indicador some, **Então** os dados continuam e vejo
   "Não foi possível atualizar. Tente novamente." (FR-005).
3. **Dado** o modo JSON, **Quando** puxo a tela, **Então** não há atualização (FR-004).

### História de Usuário 3 - Tentar novamente (Prioridade: P2)

1. **Dado** um erro inesperado ao desenhar uma tela, **Quando** ele acontece, **Então** vejo "Não
   foi possível carregar os dados." e "TENTAR NOVAMENTE", que remonta o app (FR-006).
2. **Dado** o modo Firebase com sessão salva e sem rede, **Quando** abro o app, **Então** vejo a
   mesma tela; "TENTAR NOVAMENTE" tenta restaurar de novo (FR-007).
3. **Dado** o JSON do app inválido, **Quando** abro o app, **Então** a mensagem da 007 continua sem
   botão, porque tentar de novo não muda o arquivo (FR-008).

### História de Usuário 4 - Atalhos de navegação (Prioridade: P3)

1. **Dado** o BOLETIM rolado para baixo, **Quando** toco em BOLETIM no rodapé, **Então** a tela volta
   ao topo (FR-009).
2. **Dado** a lista de dias aberta, **Quando** uso o voltar do Android ou toco fora dela, **Então** a
   lista fecha e o dia não muda (FR-010).

3. **Dado** o VoiceOver ou TalkBack ligado, **Quando** o foco chega a uma disciplina, **Então** ouço
   nome, nota e faltas e o que o toque faz (FR-011).

## Requisitos *(obrigatório)*

- **FR-001**: SAIR do cabeçalho DEVE pedir confirmação com alerta nativo: título "Sair da conta?",
  botões "Cancelar" e "Sair". No Android, voltar ou tocar fora do alerta equivale a "Cancelar".
- **FR-002**: O voltar do Android na seleção após o login DEVE pedir a mesma confirmação
  (substitui o logout direto da 005 FR-013).
- **FR-003**: Nas abas, o voltar do Android no BOLETIM DEVE ir para a AGENDA; na AGENDA DEVE seguir o
  padrão do sistema. Nunca encerra a sessão.
- **FR-004**: Só no modo Firebase, AGENDA e BOLETIM DEVEM ter puxar para atualizar (RefreshControl)
  que relê o documento do responsável no Firestore e atualiza alunos, agenda e boletim.
- **FR-005**: Se a releitura falhar, os dados DEVEM continuar e o app DEVE mostrar o alerta nativo
  "Não foi possível atualizar. Tente novamente."
- **FR-006**: Um ErrorBoundary DEVE envolver o app e mostrar a tela de erro da 007 com o botão
  "TENTAR NOVAMENTE", que remonta o app.
- **FR-007**: No modo Firebase, erro ao ler o Firestore na restauração da sessão DEVE mostrar a tela
  de erro com "TENTAR NOVAMENTE", que refaz a restauração. Sem sessão ou sem documento, vai ao login
  como hoje.
- **FR-008**: A tela de JSON inválido (007 FR-006) continua sem botão.
- **FR-009**: Tocar na aba já ativa DEVE rolar a tela ao topo (ajuste na 002).
- **FR-010**: Com a lista de dias aberta, o voltar do Android e o toque fora dela DEVEM fechar a lista
  sem trocar o dia (ajuste na 003).
- **FR-011**: Cada disciplina do boletim DEVE ser lida pelo leitor de tela como "Matemática I, nota
  7,5, 2 faltas" ("sem nota" e "faltas não informadas" sem valor; "1 falta" no singular), aberta ou
  fechada, com o hint "Mostra nota e faltas" ou "Fecha nota e faltas"; nota e faltas abertas não são
  lidas de novo (ajuste na 004).
- **FR-012**: Ao abrir um trimestre por toque, a tela DEVE rolar só o necessário para mostrar as
  disciplinas, sem levar o topo do cartão para fora da tela; já visível, não rola (ajuste na 004).
- **FR-013**: Ao escolher um aluno (após o login ou por TROCAR PERFIL), o leitor de tela DEVE ouvir
  "Mostrando <primeiro nome>" (ajuste na 005).
- **FR-014**: Com o trimestre aberto (e mais de uma disciplina), uma barra logo abaixo do cartão
  DEVE mostrar à esquerda o texto "VER TODAS" em turquesa, que abre todas as disciplinas dele; com
  todas abertas, vira "FECHAR TODAS" e fecha só as deste trimestre (ajuste na 004; revisto em
  2026-12-20: saiu de dentro do cartão para a barra, junto do ordenar).
- **FR-015**: Fechar o trimestre DEVE recolher também as disciplinas dele; ao reabrir, todas
  aparecem fechadas (ajuste na 004).
- **FR-016**: Na AGENDA, o leitor de tela DEVE ler um resumo do dia antes das aulas ("6 aulas,
  das 07:15 às 12:15") e cada aula numa leitura só ("07:15 às 08:00, Matemática I"), sem mudar
  o visual (ajuste na 003).
- **FR-017**: Os campos do login DEVEM permitir o preenchimento por gerenciador de senhas no iOS
  e no Android: CPF e e-mail como usuário, senha como senha atual (ajuste na 001).
- **FR-018**: No modo Firebase, o login DEVE abrir no último tipo usado com sucesso (CPF ou
  e-mail). Guarda só o tipo, nunca o CPF ou o e-mail, e continua após o SAIR. Sem valor
  guardado, abre em CPF, como no Figma (ajuste na 008).
- **FR-019**: No modo Firebase, se a sessão terminar fora do app (conta desativada ou senha
  trocada), o app DEVE voltar ao login e apagar a cópia offline e o aluno lembrado (ajuste na
  008).
- **FR-020**: Na mesma barra, à direita, um ícone de filtro com a ordem atual DEVE abrir o menu
  nativo do sistema (iOS e Android) com: ordem do boletim (padrão), maior nota, menor nota, mais
  faltas e nome (A a Z). A ordem vale só para aquele trimestre e só enquanto o app está aberto.
  Sem nota ou sem faltas informadas vai para o fim; empate mantém a ordem dos dados (ajuste na
  004).
- **FR-021**: Na AGENDA, num dia sem aulas, abaixo de "Sem aulas neste dia" DEVE aparecer o texto
  "VER PRÓXIMO DIA COM AULAS" em turquesa, que muda para o próximo dia com aulas; sem próximo dia
  com aulas, não aparece (ajuste na 003; acréscimo ao Figma aprovado pelo responsável em
  2026-12-20).
- **FR-022**: Com a fonte do sistema aumentada, nenhum texto DEVE ser cortado: seletores, linhas
  das listas, cartões do trimestre e de aluno, campos e botão do login usam altura mínima em vez
  de fixa; a linha do aluno no cabeçalho quebra em vez de cortar. Rodapé e ações do cabeçalho
  mantêm a altura do Figma e limitam a fonte a 1,3x. Com a fonte padrão, nada muda (ajuste
  transversal).
- **FR-023**: O leitor de tela DEVE anunciar os seletores de dia e de ano como lista de escolha
  (com o valor atual no rótulo) e os itens como opções, com o atual marcado (ajuste na 003 e 004).
- **FR-024**: No modo Firebase, o bloqueio temporário por excesso de tentativas DEVE mostrar
  "Muitas tentativas. Aguarde alguns minutos e tente novamente." no lugar da mensagem de senha
  errada (ajuste na 008).
- **FR-025**: No modo Firebase, a escolha entre CPF e e-mail no login DEVE ser feita por duas
  abas, "CPF" e "E-MAIL", na largura dos campos, com uma linha fina embaixo e um traço turquesa sob
  a aba ativa. Ao trocar, o traço DEVE deslizar até a aba escolhida, a cor do texto DEVE acompanhar
  e o campo novo DEVE entrar do lado da aba (CPF pela esquerda, e-mail pela direita), respeitando
  "reduzir movimento" do sistema. Substitui o texto "CPF | E-MAIL" da 008 (acréscimo ao Figma
  aprovado pelo responsável em 2026-12-20). O modo JSON continua só com CPF, como no Figma.
- **FR-026**: Ao abrir um trimestre, as disciplinas DEVEM entrar uma após a outra, de cima para
  baixo (200 ms cada, 30 ms entre linhas). Reordenar ou usar "VER TODAS" NÃO DEVE repetir a
  entrada. Respeita "reduzir movimento".
- **FR-027**: Ao trocar de aluno, o conteúdo da agenda ou do boletim DEVE voltar com fade
  (250 ms), respeitando "reduzir movimento".
- **FR-028**: Durante o login, o botão "FAZER LOGIN" DEVE mostrar três pontos pulsando no lugar do
  texto, ocultos ao leitor de tela (o botão já se anuncia ocupado). Acréscimo ao Figma aprovado
  pelo responsável em 2026-12-20; substitui o botão vazio da 001.
- **FR-029**: Ao trocar de ano no boletim, os trimestres DEVEM voltar com fade (200 ms),
  respeitando "reduzir movimento".
- **FR-030**: Ao abrir ou fechar uma disciplina, as linhas abaixo DEVEM deslizar até a nova
  posição (200 ms) em vez de pular, respeitando "reduzir movimento".
- **FR-031**: Ao fechar um trimestre, a lista de disciplinas DEVE encolher até sumir (250 ms,
  com fade) e os trimestres de baixo DEVEM subir junto, sem pulo, respeitando "reduzir
  movimento".
- **FR-032**: No Android, o menu de ordenar e os alertas nativos DEVEM seguir as cores do app:
  fundo escuro `#262626`, texto branco e marcação turquesa `#29F4D5`.

## Critérios de Sucesso *(obrigatório)*

- **SC-001**: Nenhum caminho do app encerra a sessão sem o toque em "Sair" no alerta.
- **SC-002**: No Firebase, uma mudança no Firestore aparece na tela após puxar para atualizar.
- **SC-003**: Nenhum erro de renderização deixa a tela vermelha ou branca em release.
