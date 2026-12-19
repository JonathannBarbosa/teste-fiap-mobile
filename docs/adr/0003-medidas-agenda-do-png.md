# ADR 0003: Medidas da agenda lidas do PNG de referência

**Status**: aceita (2026-12-19)
**Feature**: 003-agenda (FR-011)

## Contexto

O Figma MCP do plano Starter atingiu o limite de chamadas antes de a página "Aulas" ser lida.
`docs/figma/aulas.png` é um export do Figma em escala 1:1 (cada frame tem 414 px de largura).

## Decisão

- Posições, tamanhos, cores e raios da agenda são medidos em pixels desse PNG
  (`specs/003-agenda/research.md` R1).
- Fontes e pesos são estimados pela altura dos glifos e ficam provisórios: seletor e dias
  Montserrat Regular 16; horário Regular 12; disciplina Medium 16; "Sem aulas neste dia"
  Regular 20.
- Ilustração e seta: recorte 1:1 do PNG até o export do Figma (pendência P1 da 003).

## Consequências

- Os valores estimados DEVEM ser conferidos no Figma (ou com o responsável do projeto) na
  comparação final antes do merge; assets recortados DEVEM ser trocados pelo export.
- Imprecisões do desenho (recuo das aulas variando de 40 a 46) são normalizadas para o valor da
  primeira linha.
