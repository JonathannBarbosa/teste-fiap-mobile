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

## Estado atual (2026-12-17)

- Feito: constitution v1.1.0; specs aprovadas 001-login, 002-cabecalho-rodape, 003-agenda,
  004-boletim; scaffold RN 0.89 com SPM; ambiente iOS e Android instalado.
- 001-login implementado e validado no simulador iPhone 17 (2026-12-17): tema Restyle, Montserrat,
  Reanimated 4.8, AsyncStorage 3 (banco `fiap-school`, chave `session`), tela provisória pós-login
  (ADR 0001). Pendentes: T033 (roteiro no emulador Android) e T034 (comparação com o Figma).
- Jest: Reanimated 4.8.1 exige mock do inicializador (ver `jest.setup.ts`).
- Em revisão: 005-selecionar-aluno. Pendente: comportamento de "FECHAR" quando a seleção abre
  logo após o login (opções: esconder; ir para a agenda com o primeiro aluno; voltar ao login).
  Recomendação em análise: esconder "FECHAR" nesse caso e o voltar do sistema (Android) levar ao
  login. Ainda não aprovada; spec segue com a premissa "agenda do primeiro aluno".
- Pendente em 001-login: visual do carregamento no botão (indicador ou botão vazio do Figma).
- Extra adiado: ícone para ver a senha (removido em 2026-12-17; implementação no commit b3bb8f4).
- Pendente: validar no emulador Android; avaliar remoção de
  `ios/Podfile` (o tooling SPM usa CocoaPods do Gemfile internamente, então Gemfile fica).
- 002-cabecalho-rodape: clarify e plano feitos. P1 aprovado (ícones PNG com `tintColor`). P2 em
  aberto: SVG do ícone de "SAIR" e fonte do título (limite do Figma MCP Starter). SVGs do rodapé
  baixados em scratchpad, precisam ser baixados de novo (links do Figma expiram em 7 dias).
- Próximo: `/speckit-tasks` da 002 → analyze → implement.
- Branch `feat/sdd-specs` enviada ao GitHub em 2026-12-17 (sem PR).
