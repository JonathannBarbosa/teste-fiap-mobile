# FIAP School Mobile

App React Native para responsáveis acompanharem aulas e boletim dos alunos. Desenvolvido com
Spec-Driven Development (GitHub Spec Kit).

## Fontes de verdade

1. Figma (base principal, seguir à risca): https://www.figma.com/design/3L8mikUcF8hTq2Q1Eb36Gi
   Páginas: Login, Aulas, Boletim, Mudança de Aluno. Imagens de referência em `docs/figma/`.
2. Requisitos do teste: `docs/requisitos.md`.
3. Dados: `docs/responsaveis.json`.

Princípios do projeto: `.specify/memory/constitution.md`. Nada é implementado sem spec aprovada;
o que as fontes não definem é perguntado, nunca inventado.

## Stack

- React Native CLI 0.89, TypeScript strict, `@shopify/restyle`, yarn.
- iOS: Swift Package Manager (padrão do RN 0.89). Android: JDK Zulu 17, SDK em
  `~/Library/Android/sdk`.
- Seguir sempre a documentação oficial da versão em uso.

## Fluxo

`/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks` →
`/speckit-analyze` → `/speckit-implement`. Specs em `specs/<nnn-nome>/`, em português.
Commits Conventional Commits citando a spec, ex.: `feat(login): ... [001-login FR-002]`.
Desenvolvimento em branch própria; commits só locais até a entrega.
