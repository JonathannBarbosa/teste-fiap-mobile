# Pesquisa: Boletim do aluno

## R1. Medidas do Figma (página "Boletim")

O Figma MCP continua no limite do plano Starter (tentativa em 2026-12-19). As medidas foram lidas
em pixels de `docs/figma/boletim.png`, exportado em escala 1:1 (frames de 414 px de largura, topo
de cada frame em y = 0 do PNG; frames em x = 0, 454, 908 e 1362). Coordenadas em pt, relativas ao
frame. Valores marcados com * são estimados e ficam provisórios (R8).

**Título e seletor de ano (fechado)**

| Elemento | Valor |
|---|---|
| Título | "BOLETIM", mesmo estilo e posição do título da agenda (centro em y 253) |
| Caixa | x 16, largura 382, topo 281 (16 abaixo da caixa do título), altura 45, fundo `#262626`, raio 8* |
| Texto | "7EF - 2025", branco, 12 da borda esquerda, centrado na vertical; Montserrat Regular 16* |
| Seta | turquesa, 14 × 8, 12 da borda direita; para baixo fechado, para cima aberto |

**Lista de anos (aberta)**

| Elemento | Valor |
|---|---|
| Caixa | x 16, largura 382, 8 abaixo do seletor (topo 333), fundo `#262626`, raio 8*, altura pelo conteúdo |
| Linhas | uma a cada 36, padding vertical 8, texto como no seletor, 19 da borda esquerda |
| Posição | sobrepõe o primeiro trimestre |

**Trimestres**

| Elemento | Valor |
|---|---|
| Cartão | x 16, largura 382, altura 90, fundo `#4D4D4D`, raio 6*; o primeiro 16 abaixo do seletor |
| Texto | "1° TRIMESTRE", turquesa `#29F4D5`, 12 da borda esquerda, centrado; Montserrat Bold 16* |
| Seta | turquesa, 14 × 8, 12 da borda direita |
| Intervalo | 16 entre cartões fechados (frame "Dropdown de ano fechado"); ver R8 |

**Disciplinas (trimestre aberto)**

| Elemento | Valor |
|---|---|
| Primeira linha | centro 24 abaixo do cartão |
| Linha | nome em maiúsculas, branco, x 30 (14 da borda do cartão), Montserrat Regular 12*; uma a cada 37 |
| Seta | turquesa, 13 × 8, x 373 (12 da borda direita do cartão) |
| Fim da lista | 24 até o próximo cartão |

**Nota e faltas (disciplina aberta)**

| Elemento | Valor |
|---|---|
| "Nota:" | branco, x 30, centro 25 abaixo do centro do nome; Montserrat Regular 12* |
| "Faltas:" | 19 abaixo de "Nota:" |
| Valor | 15 depois do fim do rótulo (glifo a glifo), branco, Regular 12*; os valores de "Nota:" e "Faltas:" não ficam alinhados entre si (x 73 e 80), como no Figma |
| Próximo nome | centro 35 abaixo de "Faltas:" |

**Fim do conteúdo**: 32 até o rodapé nos frames longos (28 no frame curto; ver R8).

- **Decisão**: tokens novos no tema; nenhum número solto nos componentes.
- **Motivo**: princípios I e III; origem em R8.
- **Alternativas**: esperar o Figma MCP; mesma resposta da 003 (R8 da 003).

## R2. Seta transparente (vale também para a agenda)

- No boletim a seta aparece sobre três fundos: `#262626` (seletor), `#4D4D4D` (cartões) e preto
  (disciplinas). O recorte opaco da 003 mostraria um retângulo nos outros fundos.
- **Decisão**: gerar `chevron-down.png` transparente a partir do recorte do PNG, recuperando a
  opacidade de cada pixel pela mistura conhecida (pixel = a × turquesa + (1 − a) × `#262626`, logo
  a = (pixel − fundo) / (turquesa − fundo)). Não redesenha nada: é a mesma seta, sem o fundo. O
  app pinta com `tintColor` `primary`. A agenda passa a usar o mesmo asset.
- **Alternativas**: um recorte por fundo (três assets iguais); desenhar a seta (inventaria
  traço). Quando o SVG do Figma chegar (P1), substitui.

## R3. Dados e formatação

- `AlunoPublico` ganha `boletim: BoletimAnual[]` (`ano`, `turma`, `trimestres` com `trimestre`
  e `disciplinas` `{ nome, nota: number | null, faltas: number | null }`), validado na carga.
- Ordem dos anos: do mais recente ao mais antigo (FR-008), pelo número do ano.
- `formatNota`: `9.5` → "9,5", `8` → "8,0", `null` → "-" (FR-006, FR-007). `formatFaltas`:
  inteiro → texto, `null` → "-".
- Nome da disciplina em maiúsculas com `toUpperCase()` (mantém acentos: "LÍNGUA").
- Rótulo do trimestre: "<n>° TRIMESTRE" com o sinal de grau (U+00B0): no PNG o símbolo é um
  círculo sem traço, e o ordinal "º" do Montserrat tem traço. Conferir na comparação final.

## R4. Estado do boletim (FR-009, FR-013)

- Fica na casca, como o dia da agenda (R4 da 003): `{ rm, ano, abertos }`, onde `abertos` é a
  lista de chaves abertas (`"t1"`, `"t1:3"` = trimestre 1, disciplina de índice 3).
- `rm` diferente do aluno selecionado → estado inicial (ano mais recente, nada aberto). Não
  persiste: reabrir o app começa do inicial.
- Trocar de ano fecha tudo (as chaves são do ano anterior).

## R5. Rolagem da tela inteira (FR-010 da 004, FR-009 da 003)

- A casca passa a ter um `ScrollView` com o cabeçalho e o conteúdo da aba; o rodapé fica fora,
  fixo. Cada aba começa do topo.
- A agenda deixa de ter `ScrollView` próprio: `LessonList` vira lista simples dentro da rolagem
  da casca.
- Listas sobrepostas (dias, anos) são painéis absolutos com `zIndex`/`elevation` dentro do
  conteúdo; rolam junto com o seletor.
- Volume: até 3 trimestres × 12 disciplinas; `ScrollView` simples basta (princípio IV).

## R6. Animações (FR-011)

- Lista de anos: `FadeIn`/`FadeOut` 200 ms; seta gira 180° com `withTiming` 200 ms (igual à 003).
- Trimestre e disciplina: conteúdo entra com `FadeIn` e sai com `FadeOut` 200 ms; seta gira
  200 ms; os blocos abaixo descem com `LinearTransition` 200 ms.
- Todas com `ReduceMotion.System` e ≤ 400 ms. A resposta ao toque é imediata (SC-004).

## R7. Testes

- Unidade: `formatNota`, `formatFaltas`, `rotuloTrimestre`, `anosDoAluno`, `boletimEfetivo` e a
  validação do JSON (SC-001 para todas as disciplinas de todos os alunos).
- Componente: seletor de ano, trimestre (abre, fecha, vários abertos), disciplina (nota e
  faltas, "-").
- Fluxo (`App.test.tsx`): Rafael abre 1º trimestre e "LÍNGUA PORTUGUESA" (Nota 9,5, Faltas 0);
  vai a AGENDA e volta com tudo aberto; escolhe 2024; Joana só tem 2025.

## R8. Medidas lidas do PNG e inconsistências do desenho (2026-12-19)

- **Decisão**: posições, tamanhos e cores medidos no PNG 1:1; fontes, pesos e raios marcados com *
  são estimados.
- **Inconsistências do próprio Figma** (pendência P3, propostas aprovadas em 2026-12-19):
  - Intervalo entre cartões fechados: 16 no frame "Dropdown de ano fechado" e 24 nos frames com
    trimestre aberto. Proposta: 16 entre cartões e 24 depois de uma lista de disciplinas aberta.
  - Fim do conteúdo até o rodapé: 28 no frame curto e 32 nos longos. Proposta: 32.
  - Texto da lista de anos a 19 da borda e do seletor a 12. Proposta: manter como desenhado.
- **Consequências**: conferir tudo na comparação final antes do merge.

## R9. Mudanças na agenda (003)

- Rolagem da tela inteira (R5) e seta transparente com `tintColor` (R2). O restante da agenda não
  muda.

## Referências

- `ScrollView`: https://reactnative.dev/docs/scrollview
- `Image` `tintColor`: https://reactnative.dev/docs/image#tintcolor
- Reanimated, entering/exiting: https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations
- Reanimated, layout transitions: https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/layout-transitions
- Reanimated, `ReduceMotion`: https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility
- `Pressable` e acessibilidade: https://reactnative.dev/docs/accessibility

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- Rótulo "1º TRIMESTRE" usa o indicador ordinal (U+00BA), não o sinal de grau.
- Raio dos cartões 8 (era 6); lista de ano a 7 do seletor e texto a 18 da borda.
- Disciplina e nota/faltas em Montserrat Medium 12 (eram Regular); disciplina a 12 da borda (era 14); valor a 12 do rótulo, com "Faltas: " como no Figma; "Nota:" 10 abaixo do nome.
- Lista aberta: 1ª disciplina 16 abaixo do cartão e 34 da última até o próximo cartão.
- Seta: o mesmo SVG 14 × 14 da agenda.
