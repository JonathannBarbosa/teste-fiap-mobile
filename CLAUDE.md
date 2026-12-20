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

## Estado atual (2026-12-19)

- Feito: constitution v1.2.0 (sem ADRs; decisões no research.md de cada feature); specs aprovadas 001-login, 002-cabecalho-rodape, 003-agenda,
  004-boletim; scaffold RN 0.89 com SPM; ambiente iOS e Android instalado.
- 001-login implementado e validado no iPhone 17 e no emulador Android (2026-12-19).
  Pendentes: T034 (comparação com o Figma) e visual do carregamento no botão (indicador ou
  botão vazio do Figma).
- 002-cabecalho-rodape implementado e validado no iPhone 17 e no emulador Android
  (2026-12-19): casca autenticada, aluno selecionado (chave `alunoSelecionado`), abas por
  estado (research R11 da 002, substitui a tela provisória da 001). Pendentes: T031 (comparação com o Figma, obrigatória
  antes do merge) e P2 (SVG do ícone de "SAIR" e fonte do título; título provisório em
  Montserrat Bold 20). SVGs do rodapé salvos em `docs/figma/icons/`.
- Jest: Reanimated 4.8.1 exige mock do inicializador (ver `jest.setup.ts`). Fixtures de teste
  em `test/fixtures.ts`.
- Android 17: debug pede `ACCESS_LOCAL_NETWORK` para o Metro (ver README).
- Extra adiado: ícone para ver a senha (implementação no commit b3bb8f4).
- Pendente: avaliar remoção de `ios/Podfile` (o tooling SPM usa CocoaPods do Gemfile).
- 003-agenda implementada e validada no iPhone 17 (2026-12-19). Medidas do PNG 1:1 do Figma
  (research R8 da 003). Pendentes: T021 (Android), T022 (comparação com o Figma, incluindo a
  lista de dias aberta), P1 (exportar ilustração "Sem aulas" e seta do seletor), P2 (fontes
  estimadas) e P3 (recuo 40 e lista sobre as aulas). Restyle não resolve tokens de `sizes` em
  `width`/`height`: usar `useTheme().sizes`.
- 004-boletim implementada (2026-12-19): ano, trimestres, notas e faltas; a tela inteira rola
  (cabeçalho incluso), só o rodapé fixo. Medidas do PNG 1:1 (research R1/R8 da 004). Pendentes:
  validada no iPhone 17. T024 (Android), T025 (comparação com o Figma, glifo "°"),
  P1 (exportar seta) e P2 (fontes e raios estimados).
- 005-selecionar-aluno implementada (2026-12-19): seleção após o login (sem "FECHAR", voltar do
  Android = SAIR) e por "TROCAR PERFIL" (Modal sobre a casca). Medidas do PNG 1:1 (research R1/R8
  da 005). Validada no iPhone 17. Pendentes: T017 (Android), T018 (Figma), P1 (X em SVG), P2 (fontes).
- 006-splash-screen implementada (react-native-bootsplash 7.4.1; logo FIAP recortado do PNG até o
  export da "Capa", P1). 007-cenarios-de-erro implementada (sem alunos, sem agenda/boletim, JSON
  inválido), só por testes.
  de testes no README.
- 008-firebase implementada (2026-12-19): com `.env` usa Firebase Auth (e-mail/senha) e
  Firestore (`responsaveis/{uid}`), sem `.env` volta ao JSON com CPF. Projeto `teste-fiap-aluno`,
  seed `yarn seed` (gustavo@example.com / adelaide@example.com). Login por e-mail validado no
  iPhone 17. Auditoria de segurança (2026-12-20, research R9 da 008): as contas do Firebase usam
  senhas próprias de `.senhas-firebase.json` (fora do git), não as do JSON que vai no app; o seed
  precisa rodar de novo para trocar as senhas das contas existentes.
- Android validado em 2026-12-19 (emulador API 37, igual ao iOS): 003 T021, 004 T024, 005 T017,
  006 T009. README com seção de cobertura (182 testes, 95% de linhas).
- Comparação com o Figma feita em 2026-12-19 lendo os nós pelo Plugin API no Chrome (o MCP do
  Figma está sem cota no plano Starter): valores e assets reais aplicados em todas as telas
  (research.md de cada spec, seção "Conferência com o Figma"). Fonte SemiBold adicionada. Splash: logo FIAP SCHOOL do login (largura 306), decidido pelo
  responsável em 2026-12-20 (substitui a "Capa").
- Splash validada no iPhone 17 (006 T008, 2026-12-20); depois trocada para o logo FIAP SCHOOL.
- 009-melhorias implementada (2026-12-20): confirmação de SAIR e do voltar da seleção, voltar do
  BOLETIM vai à AGENDA, puxar para atualizar no Firebase, ErrorBoundary e "TENTAR NOVAMENTE" na
  restauração do Firebase, aba ativa volta ao topo, lista de dias fecha por voltar e toque fora,
  leitura completa da disciplina no leitor de tela (FR-011), rolar até o trimestre aberto (FR-012),
  anunciar a troca de aluno (FR-013), VER TODAS / FECHAR TODAS no cartão do trimestre (FR-014),
  fechar o trimestre recolhe as disciplinas (FR-015), resumo do dia na agenda para leitor de tela
  (FR-016), gerenciador de senhas no login (FR-017), lembrar o tipo de login (FR-018) e sessão
  revogada no Firebase (FR-019). T019 (validar FR-016 a FR-019 nos aparelhos) pendente.
  Barra do trimestre aberto com VER TODAS e ordenar pelo menu nativo (FR-020,
  `@react-native-menu/menu`), validada no Android e no iPhone 17.
  Abas CPF / E-MAIL com traço animado no login (FR-025, R17); recuperação de senha recusada (o PDF
  proíbe).
  Atalho no dia sem aulas (FR-021), fonte grande sem cortar (FR-022), seletores como lista de
  escolha (FR-023) e mensagem de muitas tentativas (FR-024). Área de toque 44 nas listas recusada pelo
  responsável: exigiria mudar o espaçamento do Figma (research R16).
- 010-dados-offline implementada (2026-12-20): cópia criptografada do responsável
  (react-native-keychain 11.0.0) para reabrir sem internet no Firebase. Coberta por testes; o teste
  sem rede no emulador não roda em debug (o bundle vem do Metro pela rede).
  Validada no emulador Android e pelo responsável (2026-12-20).
- Próximo: README com prints, bundle id do iOS (ainda o
  do template), merge na `main` e repositório público (privado hoje; publicar só ao final, com o
  usuário). Propostas de melhoria: artefato https://claude.ai/artifact/VamepBkT7Mf9WRxCAxxFKa.
- Branch `feat/sdd-specs` enviada ao GitHub em 2026-12-20 com tudo até a auditoria de segurança e
  o README com prints (sem PR; repositório ainda privado, `main` sem merge).
