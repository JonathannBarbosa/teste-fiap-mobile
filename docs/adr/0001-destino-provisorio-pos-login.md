# ADR 0001: Destino provisório após o login

**Status**: substituída pela feature 002-cabecalho-rodape (2026-12-19), ver ADR 0002
**Feature**: 001-login (FR-007, FR-009, SC-003)

## Contexto

A spec do login manda abrir a tela de aulas (feature 003) ou, para responsáveis com mais de um
aluno, a seleção de aluno (feature 005), e encerrar a sessão pelo "SAIR" do cabeçalho (feature
002). Nenhuma dessas telas existe quando o login é implementado. Sem um destino, não é possível
validar o login e a sessão persistida no aparelho.

## Decisão

Até as features 002, 003 e 005 serem implementadas, o login bem-sucedido abre uma tela
provisória com o nome do responsável e um botão provisório "SAIR" que encerra a sessão.
A tela fica em `src/features/provisional/` e não faz parte do produto final.

## Consequências

- FR-007, FR-009 e SC-003 ficam cumpridos de forma provisória; o cumprimento completo depende
  das features 003 e 005.
- A tela provisória e o seu "SAIR" DEVEM ser removidos quando a 002 ou a 003 entrar.
- A tela provisória não segue frame do Figma (não existe um); é a única exceção ao princípio III
  nesta feature.
