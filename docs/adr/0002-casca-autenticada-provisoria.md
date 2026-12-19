# ADR 0002: Casca autenticada com decisões provisórias

**Status**: aceita (2026-12-19)
**Feature**: 002-cabecalho-rodape (FR-003, FR-004, FR-005, FR-007, FR-009, FR-013)

## Contexto

O cabeçalho e o rodapé precisam de telas onde ficar, mas as features 003 (agenda), 004
(boletim) e 005 (seleção de aluno) ainda não existem. Além disso, o limite do plano Starter do
Figma MCP impediu a leitura do frame 3:908 (ícone de "SAIR"), e o estilo do título "AGENDA" /
"BOLETIM" não pôde ser lido das camadas (pendência P2).

## Decisões

1. **Navegação por estado.** A troca entre AGENDA e BOLETIM é um estado local
   (`'agenda' | 'boletim'`) da casca, sem biblioteca de navegação. São duas abas sem pilha; o
   voltar do Android segue o padrão do sistema (sai do app).
2. **Seleção provisória.** Enquanto a 005 não existir, o responsável com mais de um aluno entra
   com o primeiro aluno da lista, e "TROCAR PERFIL" aparece sem ação (FR-009).
3. **Valores provisórios fora do Figma (P2).** Até o SVG e a fonte chegarem:
   - título "AGENDA" / "BOLETIM" em Montserrat Bold 20, cor `primary`, lido do PNG de referência;
   - distância de 24 entre "TROCAR PERFIL" e "SAIR", medida no PNG;
   - "SAIR" só com o texto, sem o ícone 10 × 10.

## Consequências

- A ADR 0001 (tela provisória do login) é substituída por esta casca.
- A 005 troca a regra de seleção provisória pela tela de seleção.
- Os valores do item 3 DEVEM ser conferidos e corrigidos na comparação com o Figma (T031) antes
  do merge; enquanto isso, são a única exceção ao princípio III nesta feature.
- Sem dependência nova; uma biblioteca de navegação só entra se uma feature futura precisar de
  pilha de telas.
