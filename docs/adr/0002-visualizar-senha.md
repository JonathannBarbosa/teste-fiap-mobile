# ADR 0002: Ícone para visualizar a senha no login

**Status**: aceita (2026-12-17)
**Feature**: 001-login (FR-016)

## Contexto

O Figma (base principal) e o documento do teste não preveem a opção de ver a senha. O campo
mostra a senha como asteriscos (FR-003). O responsável do projeto pediu a opção como melhoria de
usabilidade, para conferir o que foi digitado.

## Decisão

- Ícone de olho à direita do campo senha, alinhado ao valor digitado, sem deslocar o texto
  centralizado do Figma.
- Toque alterna entre texto visível e asteriscos; a senha começa oculta.
- Ícone desenhado com componentes do próprio React Native (sem biblioteca de ícones nem SVG),
  na cor `lineInactive` quando oculta e `textPrimary` quando visível; área de toque de 44 pt.
- Acessibilidade: `accessibilityRole="button"`, rótulo "Mostrar senha" / "Ocultar senha".

## Consequências

- Diferença visível em relação ao Figma, justificada no README como extra.
- Com a senha visível, ela aparece na tela; o estado não é persistido e volta a oculto ao
  reabrir o login.
- Nenhuma dependência nova (constitution VII).
