# Teste técnico de Mobile - FIAP (transcrição do PDF)

Fonte: documento do teste técnico.

## Desafio
App para os responsáveis dos alunos da FIAP School acompanharem as aulas do dia e o boletim anual (notas e faltas). Seguir o layout do Figma e usar o JSON com dados de responsáveis.
- Tela de autenticação
- Duas telas principais: aulas e boletim
- Tela secundária para selecionar o aluno vinculado ao responsável

## Materiais
- Figma: https://www.figma.com/design/lWgkJr0vc9ZiQQylY2J4Zt/Teste-T%C3%A9cnico-Mobile---FIAP?node-id=4001-2
- JSON: https://drive.google.com/file/d/1Ys7Eujs5291Dr6Z1GhMrhAhxjgAaSa3V/view

## Telas não autenticadas
### Login
- CPF e senha do responsável como credenciais
- Máscara XXX.XXX.XXX-XX no CPF
- Mensagem de erro para CPF ou senha inválidos
- Sem recuperação de senha nem cadastro
- Manter sessão ao fechar e reabrir; se autenticado, abrir em Aulas

## Telas autenticadas
### Requisitos gerais
- Cabeçalho em todas as telas autenticadas com:
  - primeiro nome do responsável
  - primeiro nome, RM, turma e período do aluno selecionado
  - botão para a seleção de aluno, se o responsável tiver mais de um aluno
  - botão de logout
- Rodapé com navegação entre Aulas e Boletim

### 1. Aulas
- Exibir as aulas de um dia: horário de início e término, disciplina
- Navegação entre os dias da semana

### 2. Boletim
- Exibir o boletim de 2025, só o 1º trimestre avaliado
- Mostrar ano, turma e trimestres com disciplinas, notas gerais e faltas
- Bônus: navegar entre anos anteriores, se houver dados

### 3. Escolha do aluno
- Não exibir quando o responsável tem só um aluno
- Lista com nome completo, RM e turma
- Após selecionar, voltar à tela anterior
- Não faz parte da navegação do rodapé

## Requisitos do desenvolvimento
1. Todas as telas devem ter animações: app fluido, efeitos que melhorem a UX sem prejudicar a performance
2. Desenvolvido com IA, de forma estruturada, com SDD (Spec-Driven Development). Ideal que os arquivos de configuração da IA fiquem no projeto

## Tecnologias obrigatórias
- React Native CLI
- TypeScript
- Restyle
- Demais dependências a critério, só as necessárias
- yarn (npm permitido)

## Entrega
- README.md com instalação e dependências (opcional: fotos/vídeos do app)
- Funcionar em iOS e Android
- Repositório público no GitHub; enviar o link por e-mail para liderancadev@fiap.com.br
- Extras bem-vindos: splash screen, testes unitários, cenários de erro (ex.: responsável sem alunos), Firebase ou API própria no lugar do JSON (com passo a passo no README; com Firebase pode usar e-mail no login)
