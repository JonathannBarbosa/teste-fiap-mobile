# Pesquisa: Agenda de aulas

## R1. Medidas do Figma (página "Aulas")

O Figma MCP atingiu o limite do plano Starter antes de ler a página "Aulas" (2026-12-19). As
medidas abaixo foram lidas em pixels de `docs/figma/aulas.png`, exportado em escala 1:1 (cada
frame tem 414 px de largura; topo do frame em y = 124 do PNG). Coordenadas em pt, relativas ao
frame. Valores marcados com * são estimados (fonte e peso) e ficam provisórios (R8).

**Seletor de dia (fechado)**

| Elemento | Valor |
|---|---|
| Caixa | x 24, largura 366, topo 297 (32 abaixo do título), altura 45, fundo `#262626`, raio 8 |
| Texto | "16 de março, domingo", branco, 16 da borda esquerda, centrado na vertical; Montserrat Regular 16* |
| Seta | chevron turquesa `#29F4D5`, 14 × 8, 16 da borda direita; aponta para baixo fechado e para cima aberto |

**Lista de dias (aberta)**

| Elemento | Valor |
|---|---|
| Caixa | mesma largura do seletor, 8 abaixo dele (topo 349), fundo `#262626`, raio 8, altura pelo conteúdo |
| Linhas | 7 dias, uma a cada 36; padding vertical da caixa 8; texto como no seletor (Regular 16*, branco) |
| Posição | sobrepõe o conteúdo abaixo do seletor |

**Lista de aulas**

| Elemento | Valor |
|---|---|
| Primeira aula | 24 abaixo do seletor |
| Marcador | círculo vazado 6 × 6, contorno branco de 1, a 16 da borda do seletor (x 40), centrado na linha do horário |
| Horário | "07:15 - 08:00", branco, Montserrat Regular 12*, x 57 (11 depois do marcador) |
| Disciplina | branco, Montserrat Medium 16*, 8 abaixo do horário, alinhada ao horário |
| Intervalo | 16 entre o fim de uma aula e o horário da próxima (passo de 59) |

O recuo do PNG varia alguns pixels entre linhas (x 40 a 46); é imprecisão do desenho e o
código usa o recuo da primeira linha.

**Sem aulas**

| Elemento | Valor |
|---|---|
| Ilustração | conteúdo de x 55 a 368 e y 372 a 565 do frame; recorte 324 × 194 centrado no frame (x 45 a 368, fundo preto), 30 abaixo do seletor. Medição revista em 2026-12-19: a primeira (290 × 172) cortava o degradê à direita e embaixo |
| Texto | "Sem aulas neste dia", branco, centrado, Montserrat Regular 20*, caixa 24 abaixo da ilustração (topo 590 do frame) |

- **Decisão**: tokens novos no tema com esses valores; nenhum número solto nos componentes.
- **Motivo**: princípios I e III; a origem (PNG 1:1) fica registrada em R8.
- **Alternativas**: esperar o limite do Figma MCP renovar; bloquearia a feature sem ganho de
  medida (o PNG é 1:1), só de fonte e peso, que ficam para a comparação final.

## R2. Assets

> Atualizado em 2026-12-19 pela 004 (research R2 da 004): a seta passa a ser um PNG sem fundo,
> pintado com `tintColor` `primary`, usado na agenda e no boletim.

- **Ilustração "Sem aulas" e seta do seletor**: precisam sair do Figma. Pendência **P1**:
  exportar a ilustração em PNG @1x/@2x/@3x e a seta em SVG para `docs/figma/`. Até lá, recorte
  1:1 de `docs/figma/aulas.png` (fica serrilhado em telas @2x/@3x; só provisório).
- A seta é o recorte do PNG, já turquesa sobre `#262626` (opaco), usado sem `tintColor`
  (tingir pintaria o retângulo inteiro); aberta = mesma imagem girada 180° (animado), sem
  segundo asset. Quando o SVG do Figma chegar (P1), vira PNG transparente com `tintColor`.

## R3. Dados e datas

- `AlunoPublico` ganha `agenda: DiaAgenda[]` (`dia` ISO `AAAA-MM-DD`, `aulas` com `horario` e
  `disciplina`), validado na carga do JSON.
- Formatação "16 de março, domingo" escrita no projeto: nomes de meses e dias em português e
  dia da semana por `Date.UTC(...).getUTCDay()`.
- **Motivo**: princípio VII (utilitário simples) e independência do suporte a `Intl` do Hermes
  em cada plataforma; testável com Jest para todos os dias do JSON (SC-003).
- Horário exibido como vem dos dados (premissa da spec).

## R4. Estado do dia escolhido (FR-008, FR-012)

- O dia fica na casca (`AuthenticatedShell`), em `{ rm, dia }`; a tela de agenda recebe o dia e
  `onChange`. Ao voltar de BOLETIM, o dia é o mesmo.
- Se `rm` do estado for diferente do aluno selecionado, o dia é o inicial (primeiro da agenda).
- Não persiste no aparelho: reabrir o app começa no dia inicial.
- **Alternativa**: manter a tela de agenda montada e escondida; custa render e memória sem
  necessidade.

## R5. Seletor e lista

> Atualizado em 2026-12-19 pela 004 (research R5 da 004): a lista de aulas deixa de ter
> `ScrollView` próprio; a casca rola a tela inteira, com o rodapé fixo (FR-009).

- Seletor: `Pressable` com `accessibilityRole="button"`, `accessibilityState={{ expanded }}` e
  rótulo com o dia.
- Lista de dias: painel absoluto abaixo do seletor (sobrepõe as aulas, como no Figma), itens com
  `accessibilityRole="button"` e `selected` no dia atual.
- Lista de aulas: `ScrollView` (6 aulas por dia no máximo nos dados; virtualizar não se paga,
  princípio IV) com rolagem quando exceder a tela (FR-009).

## R6. Animações (FR-010)

- Abrir/fechar a lista: `FadeIn`/`FadeOut` 200 ms; seta gira 180° com `withTiming` 200 ms.
- Troca de dia: aulas entram com `FadeIn` 200 ms com `key` pelo dia.
- Sem aulas: ilustração e texto com `FadeIn` 300 ms.
- Todas com `ReduceMotion.System` e ≤ 400 ms. A lista aparece no quadro seguinte ao toque
  (SC-004, 300 ms).

## R7. Testes

- Unidade: `formatDia` para os 7 dias de todos os alunos; `diaInicial`; `aulasDoDia`.
- Componente: seletor (abre, troca, fecha sem trocar, seta e `expanded`), lista de aulas, sem
  aulas.
- Fluxo (`App.test.tsx`): Gustavo vê 16 de março sem aulas; escolhe 17 e vê "07:15 - 08:00" e
  "Matemática I"; troca para BOLETIM e volta com 17 ainda escolhido.

## R8. Medidas lidas do PNG (aceita em 2026-12-19)

- **Decisão**: posições, tamanhos, cores e raios da agenda medidos em pixels de
  `docs/figma/aulas.png` (export 1:1); fontes e pesos estimados pela altura dos glifos (os
  marcados com * em R1); ilustração e seta recortadas do PNG até o export do Figma (P1).
- **Motivo**: o Figma MCP do plano Starter atingiu o limite antes de ler a página "Aulas".
- **Consequências**: valores estimados e recortes DEVEM ser conferidos e trocados na comparação
  final (T022) antes do merge; o recuo das aulas, que varia de 40 a 46 no desenho, é
  normalizado para o da primeira linha (P3).

## Referências

- Reanimated, animações de layout: https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations
- Reanimated, `ReduceMotion`: https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility
- `ScrollView`: https://reactnative.dev/docs/scrollview
- `Pressable` e acessibilidade: https://reactnative.dev/docs/accessibility
- `Image` `tintColor`: https://reactnative.dev/docs/image#tintcolor
- Hermes e `Intl`: https://reactnative.dev/docs/hermes

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- Seta do seletor: SVG exportado (`docs/figma/icons/chevron-down.svg`), frame 14 × 14; PNGs 1x/2x/3x gerados dele.
- Lista de dias a 7 do seletor (era 8); marcador da aula com borda #CCCCCC (era branca) e 10 até o texto (era 11).
- Disciplina da aula em Montserrat SemiBold 16: `Montserrat-SemiBold.ttf` adicionado, do mesmo repositório oficial das outras fontes (JulietaUla/Montserrat, OFL).
- Ilustração "Sem aulas": imagem original do Figma (328 × 290, em `docs/figma/no-classroom-original.png`) com o recorte do nó (328 × 208 do topo); 20 abaixo do seletor e texto 20 abaixo dela.
- O Figma tem pequenos desalinhamentos de 2 a 6 px entre itens repetidos (lista de dias em x 26, aulas em x 43 e 46); o app mantém o alinhamento do primeiro item.
