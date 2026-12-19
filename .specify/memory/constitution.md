<!--
Sync Impact Report
- Version change: 1.1.0 -> 1.2.0 (MINOR: ADRs retirados; decisões ficam nos artefatos do Spec Kit)
- Modified principles:
  I. Fontes de Verdade: lacunas resolvidas por `/speckit-clarify` ou registradas no research.md
  II. Stack Obrigatória: versões e justificativas citadas na spec, no plano ou no research.md
  VII. Simplicidade: justificativas de dependência e exceções no plano ou no research.md
- Modified sections: Padrões de Documentação, Fluxo de Desenvolvimento, Governance
- Removed: exigência de ADR em `docs/adr/` (pasta removida; conteúdo movido para os research.md
  das features 001, 002 e 003)
- Templates requiring updates: none (spec, plan and tasks templates read this file at runtime)
- Deferred TODOs: none
-->

# FIAP School Mobile Constitution

## Core Principles

### I. Fontes de Verdade (NÃO NEGOCIÁVEL)

O produto é definido exclusivamente por três fontes:

1. **Figma do projeto (base principal)**: telas, estados, textos, layout e visual. Imagens de
   referência em `docs/figma/`. O que o Figma desenha MUST ser seguido à risca.
2. `docs/requisitos.md`: transcrição do documento do teste técnico, para os requisitos que o
   Figma não desenha (ex.: sessão persistente, logout, validação de credenciais).
3. `docs/responsaveis.json`: dados dos responsáveis e alunos.

- Toda funcionalidade, tela, estado e texto MUST ser rastreável a pelo menos uma fonte.
- Nenhum código MUST ser escrito sem uma spec aprovada que o descreva.
- Quando as fontes forem omissas ou conflitantes, a lacuna MUST ser registrada e resolvida
  via `/speckit-clarify` ou registrada no `research.md` da feature (Decisão / Motivo / Alternativas) antes da implementação. Suposições silenciosas são proibidas.
- Funcionalidades extras (sugestões opcionais do teste) MUST NOT ser implementadas sem
  decisão registrada.

Rationale: o teste avalia aderência a requisitos; tudo o que for inventado é risco, não valor.

### II. Stack Obrigatória e Documentação Oficial

- A base MUST ser React Native CLI, TypeScript em modo `strict` e `@shopify/restyle`,
  conforme exigido pelo teste.
- As dependências nativas do iOS MUST ser gerenciadas por Swift Package Manager, padrão do
  React Native na versão adotada.
- O gerenciador de pacotes MUST ser yarn.
- Toda instalação, configuração e uso de biblioteca MUST seguir a documentação oficial da
  versão adotada, citada na spec, no plano ou no `research.md` da feature.
- `any`, `@ts-ignore` e `eslint-disable` MUST NOT ser usados sem justificativa escrita no
  próprio código e no `research.md` da feature.

Rationale: a stack é requisito do avaliador; a doc oficial evita configuração improvisada.

### III. Fidelidade ao Design

- Cada tela MUST reproduzir o Figma: layout, cores, tipografia, espaçamentos, textos e todos
  os estados desenhados (ex.: inicial, preenchido, carregando, erro, vazio, aberto/fechado).
- Cores, fontes, tamanhos e espaçamentos MUST vir de tokens do tema Restyle extraídos do Figma.
  Valores literais de estilo em componentes MUST NOT ser usados.
- Textos visíveis MUST ser idênticos aos do Figma ou do documento do teste.
- Cada tela concluída MUST ser comparada lado a lado com o frame do Figma antes do merge.

Rationale: o teste exige seguir o design à risca.

### IV. Performance e Animação

- Todas as telas MUST conter animações, conforme o teste.
- Animações MUST rodar na UI thread (`react-native-reanimated`), sem bloquear a JS thread.
- Animações MUST ser curtas (até 400 ms), com propósito de feedback ou orientação, e MUST
  respeitar a configuração de redução de movimento do sistema.
- Listas MUST usar componentes virtualizados quando o volume justificar; re-renderizações
  desnecessárias MUST ser evitadas (memoização onde houver ganho medido ou evidente).
- Nenhuma operação síncrona pesada MUST ocorrer durante a renderização.

Rationale: o teste pede app fluido, com efeitos que não prejudiquem a performance.

### V. Qualidade Verificável

- Todo requisito MUST ter cenário de aceite testável (Dado / Quando / Então) na spec.
- Regras de negócio e utilitários (autenticação, máscara de CPF, formatação de datas, notas e
  horários, seleção de aluno, sessão) MUST ter testes unitários com Jest.
- Componentes com lógica de estado MUST ter testes com `@testing-library/react-native`.
- Testes MUST ser escritos a partir dos critérios de aceite, antes ou junto da implementação.
- `yarn tsc --noEmit`, `yarn lint` e `yarn test` MUST passar sem erros nem avisos antes de
  cada merge.
- O app MUST funcionar em iOS e Android.

Rationale: qualidade comprovada por teste, não por afirmação.

### VI. Segurança e Privacidade

- Senhas MUST NOT ser persistidas, registradas em log ou mantidas em estado após a autenticação.
- A sessão persistida MUST conter apenas o identificador mínimo necessário para restaurá-la.
- CPF, senha e dados pessoais MUST NOT aparecer em logs, mensagens de erro ou analytics.
- Mensagens de erro de autenticação MUST NOT revelar qual credencial está incorreta.
- Segredos e chaves MUST NOT ser versionados.
- Dados de entrada MUST ser validados e tipados na fronteira (JSON e formulários).

Rationale: o app lida com dados de responsáveis e menores de idade.

### VII. Simplicidade e Dependências Mínimas

- Uma dependência só MUST ser adicionada se resolver necessidade de uma spec que não seja
  razoável resolver com a plataforma; a justificativa MUST constar no plano ou no `research.md`.
- Utilitários simples (máscara, formatação) MUST ser implementados no projeto.
- Estado global MUST usar React Context e `useReducer`, salvo decisão em contrário registrada no `research.md`.
- YAGNI: abstrações MUST existir apenas quando uma spec as exigir.

Rationale: o teste pede apenas as dependências necessárias.

## Padrões de Documentação

- Specs MUST seguir o template oficial do Spec Kit (`.specify/templates/spec-template.md`).
- Requisitos MUST ser necessários, não ambíguos, verificáveis e rastreáveis.
- Requisitos funcionais MUST usar o ID do template (`FR-001`) no formato "O sistema DEVE ...".
- Cenários de aceite MUST usar Dado / Quando / Então, como no template do Spec Kit, e
  referenciar o ID do requisito.
- Decisões de arquitetura ou de interpretação MUST ser registradas no `research.md` da feature (Decisão / Motivo / Alternativas)
  e, quando ainda abertas, nas pendências do `plan.md`.
- O plano MUST manter uma matriz de rastreabilidade: requisito -> spec -> task -> teste.
- Specs, planos e demais artefatos MUST ser escritos em português do Brasil.

## Fluxo de Desenvolvimento e Quality Gates

- Fluxo obrigatório por feature: `/speckit-specify` -> `/speckit-clarify` -> `/speckit-plan`
  -> `/speckit-tasks` -> `/speckit-analyze` -> `/speckit-implement`.
- Trabalho MUST ocorrer em branch própria; `main` MUST receber apenas código revisado.
- Commits MUST seguir Conventional Commits e citar a spec ou task (ex.:
  `feat(login): aplica máscara de CPF [001-login FR-002]`).
- Gates antes do merge: specs aprovadas pelo responsável do projeto; testes, tipos e lint
  passando; comparação com o Figma feita; app executado em iOS e Android.
- O `README.md` MUST conter instalação, execução em iOS e Android, dependências e motivo de
  cada uma, onde estão as decisões (research.md de cada feature) e o processo SDD usado.

## Governance

- Esta constitution prevalece sobre qualquer outra prática ou preferência no projeto.
- Emendas MUST ser propostas por escrito, aprovadas pelo responsável do projeto e registradas
  com nova versão e Sync Impact Report.
- Versionamento semântico: MAJOR para remoção ou redefinição de princípio; MINOR para novo
  princípio ou seção; PATCH para esclarecimentos de redação.
- Toda spec, plano e revisão de código MUST verificar conformidade com estes princípios;
  qualquer exceção MUST ser justificada no `research.md` da feature.

**Version**: 1.2.0 | **Ratified**: 2026-12-17 | **Last Amended**: 2026-12-19
