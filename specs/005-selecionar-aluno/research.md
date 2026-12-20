# Pesquisa: Seleção do aluno

**Feature**: 005-selecionar-aluno | **Data**: 2026-12-19

O Figma MCP continua no limite do plano Starter. Todas as medidas vêm do PNG 1:1
`docs/figma/mudanca-aluno.png` (414 × 736, mesma escala dos outros frames). Valores com * são
estimados (P2).

## R1. Medidas e estilos do frame "Mudança de aluno"

| Elemento | Medida no PNG | Token / variante |
|---|---|---|
| "FECHAR" | texto turquesa, caixa x 297–364, topo da letra y 23; Bold 16* | variante `closeLabel` (Bold 16 / 20, `primary`) |
| Ícone X | 18 × 18, turquesa, x 377–394, y 19–36; 13 depois do texto; 20 da borda direita | sizes `closeIcon` 18; spacing `closeIconGap` 13, `closeInset` 20 |
| Título | 2 linhas centradas, "Escolha o perfil" / "que você quer visualizar"; Regular 24*, linhas a cada 29 | variante `selectTitle` (Regular 24 / 29, `textPrimary`, centro) |
| Cartões | x 16, largura 382, altura 90, fundo `#4D4D4D`, raio 6*; 16 entre cartões | `card`, sizes `trimesterHeight` 90 (reuso), borderRadii `card`, spacing `s` |
| Destaque | borda de 1 px `#29F4D5` só no selecionado | `primary`, sizes `hairline` |
| Nome | maiúsculas, Medium 16* branco, 16 da borda do cartão | variante `lessonSubject` (reuso, M16/20) |
| Linha do aluno | "<turma> - RM <rm> - <período>", Regular 16* branco | variante `selector` (reuso, R16/20) |
| Texto no cartão | nome e linha centrados na vertical: 20 + 16 + 20 dentro de 90 | spacing `s` entre as linhas |
| Posição vertical | X a 19 do topo; caixa do título a 208; título ao 1º cartão: 65 | spacing `closeTop` 19, `selectTitleTop` 208, `titleToCards` 65 |

- **Decisão**: tokens novos `closeLabel`, `selectTitle`, `closeIcon`, `closeIconGap`, `closeInset`,
  `closeTop` 19, `selectTitleTop` 208, `titleToCards` 65, `cardTextInset` 16; o resto reusa tokens da 003 e da 004.
- **Motivo**: constitution III (só tokens); mesmos valores que o boletim usa para cartões.
- **Alternativas**: valores literais na tela (rejeitado pela constitution).

## R2. Ícone X

- **Decisão**: recortar o X do PNG (x 377–394, y 19–36) e calcular a transparência pelo brilho
  sobre o preto, como a seta da 004 (R2). Salvar em `src/assets/images/close.png`, pintado pelo app
  com `tintColor` `primary`.
- **Motivo**: o Figma MCP não exporta; o recorte mantém o desenho do Figma sem redesenhar.
- **Alternativas**: desenhar o X com Views (rejeitado: não é o asset do Figma);
  `react-native-svg` (rejeitado: dependência nova sem SVG exportado). Pendência P1: export SVG.

## R3. Onde a tela vive e navegação

- **Decisão**: um único componente `StudentSelectScreen` com modo `apos-login` ou `trocar`.
  - `apos-login`: a casca (`AuthenticatedShell`) renderiza só a tela, sem cabeçalho nem rodapé,
    enquanto o aluno selecionado está em `escolhendo`.
  - `trocar`: aberta por "TROCAR PERFIL" dentro de um `Modal` do React Native (`transparent`,
    `animationType="none"`, `statusBarTranslucent`), por cima da casca, que fica montada.
- **Motivo**: o `Modal` cobre cabeçalho e rodapé (FR-009) e entrega o voltar do Android em
  `onRequestClose` (FR-013), sem biblioteca de navegação. A casca montada mantém aba, dia e
  boletim ao fechar (FR-006).
- **Alternativas**: React Navigation (rejeitado: dependência nova para uma tela);
  desmontar a casca ao abrir (rejeitado: perde o estado ao "FECHAR").

## R4. Estado do aluno selecionado

- **Decisão**: `SelectedStudentState` ganha `{ status: 'escolhendo' }`. Na carga:
  lembrado → `ready` com ele; 1 aluno → `ready` com ele (FR-008); mais de um sem lembrado →
  `escolhendo` (FR-007); nenhum → `ready` com `null`. `select` grava e vai para `ready`.
  `selecaoInicial` provisória da 002 (R11) sai.
- **Motivo**: a regra provisória da 002 é substituída; a tela após o login depende só do estado.
- **Alternativas**: flag separada na casca (rejeitado: duas fontes da mesma verdade).

## R5. Voltar do Android após o login

- **Decisão**: no modo `apos-login`, `BackHandler` chama `signOut` do `AuthContext`, o mesmo de
  "SAIR" (apaga sessão e aluno lembrado). No modo `trocar`, `onRequestClose` do `Modal` = "FECHAR".
- **Motivo**: FR-013; reusa o fluxo de "SAIR" da 002.

## R6. Animações

- **Decisão**: fundo da tela com `FadeIn`/`FadeOut` 200 ms; título e cartões com `FadeInDown`
  escalonado (título 0, cartões +80 ms cada), como a entrada do login; todos com
  `reduceMotion: ReduceMotion.System`. No modo `trocar`, o `Modal` só fecha depois do `FadeOut`.
- **Motivo**: FR-010, constitution IV; mesmo padrão aprovado na 001.

## R7. Testes

- Unidade: `selectedStudentReducer` e a carga (`escolhendo` para 2 alunos sem lembrado, `ready`
  para 1 aluno e para lembrado).
- Componente: `StudentSelectScreen` (textos, cartões, destaque, "FECHAR" só no modo `trocar`,
  toque no cartão chama `onEscolher`).
- Fluxo (`App.test.tsx`): Gustavo entra e vê a seleção; escolhe Joana e vê "JOANA"; "TROCAR
  PERFIL" abre a tela com Joana destacada; "FECHAR" mantém Joana; Adelaide vai direto à agenda.
  Voltar do Android: teste do `BackHandler` com o mock do React Native.

## R8. Inconsistências e posição (P3)

**Decidido em 2026-12-19 ("seguir o layout do Figma")**:

- Recuo do texto nos cartões: 16 da borda, o valor do Figma para os dois nomes e a linha de
  Rafael (a diferença entre "R" e "J" é o desenho da letra). A linha de Joana está 3 px à esquerda
  no Figma; a lista é gerada pelos dados, então usa o mesmo 16.
- Posição vertical: as distâncias do topo do Figma, a partir da área segura, como nas outras
  telas: linha do "FECHAR" no topo (X a 19), caixa do título a 208, cartões 65 abaixo do título.
  Sem centralizar (regra que o Figma não define).

## Referências

- Modal: https://reactnative.dev/docs/modal
- BackHandler: https://reactnative.dev/docs/backhandler
- Reanimated, animações de layout: https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- X exportado em SVG (`docs/figma/icons/close.svg`), frame 24 × 24 a 16 do topo e da direita; FECHAR a 8 do X.
- Título a 209 do topo e cartões 64 abaixo dele; nome Medium 16 a 16 do topo do cartão e a linha do aluno 18 abaixo; raio 8.
