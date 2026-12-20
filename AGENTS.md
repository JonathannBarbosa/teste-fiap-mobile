# FIAP School Mobile — instruções para agentes de IA

App React Native para responsáveis acompanharem aulas e boletim dos alunos. Desenvolvido com
Spec-Driven Development (GitHub Spec Kit). Este arquivo vale para qualquer agente de IA
(Claude Code, Codex, Cursor, Copilot, Gemini e outros); o `CLAUDE.md` só o importa.

## Fontes de verdade

1. Figma (base principal, seguir à risca): https://www.figma.com/design/3L8mikUcF8hTq2Q1Eb36Gi
   Páginas: Login, Aulas, Boletim, Mudança de Aluno. Imagens de referência em `docs/figma/`.
2. Requisitos do teste: `docs/requisitos.md`. Não contrariar o PDF (ex.: sem recuperação de senha
   nem cadastro).
3. Dados: `docs/responsaveis.json`.

Princípios do projeto: `.specify/memory/constitution.md`. Nada é implementado sem spec aprovada;
o que as fontes não definem é perguntado, nunca inventado. Tudo que acrescenta algo à tela do
Figma é marcado como acréscimo e registrado na spec, com aprovação do responsável.

## Stack e comandos

- React Native CLI 0.89, TypeScript strict, `@shopify/restyle`, Reanimated, yarn 3.6.4.
- iOS: Swift Package Manager (padrão do RN 0.89). Android: JDK Zulu 17.
- Seguir sempre a documentação oficial da versão em uso.
- `yarn install`, `yarn start`, `yarn ios`, `yarn android`.
- Antes de cada commit: `yarn tsc --noEmit`, `yarn lint` e `yarn jest` passando.

## Fluxo SDD

Cada feature tem uma pasta `specs/<nnn-nome>/`, em português, e passa pelas etapas:

| Etapa | Comando do Spec Kit | Artefato |
|---|---|---|
| Especificar | `/speckit-specify` | `spec.md` |
| Esclarecer | `/speckit-clarify` | perguntas e respostas em `spec.md` |
| Planejar | `/speckit-plan` | `plan.md`, `research.md`, `data-model.md`, `contracts/` |
| Tarefas | `/speckit-tasks` | `tasks.md` |
| Analisar | `/speckit-analyze` | consistência entre spec, plano e tarefas |
| Implementar | `/speckit-implement` | código, testes e tarefas marcadas `[X]` |

Os comandos já vêm instalados para o Claude Code (`.claude/skills/`). Para outra IA:

- instalar os comandos dela com `specify integration install <nome>` (lista em
  `specify integration list`, ex.: `codex`, `cursor-agent`, `copilot`, `gemini`); ou
- seguir as etapas à mão, usando os modelos em `.specify/templates/` e uma spec existente em
  `specs/` como exemplo.

## Regras

- Commits em Conventional Commits citando a spec, ex.: `feat(login): ... [001-login FR-002]`.
- Decisões ficam no `research.md` de cada feature (sem ADRs separados).
- Nunca versionar segredos: `.env` e `.senhas-firebase.json` ficam fora do git.
- Credenciais de teste vêm de `docs/responsaveis.json`; não copiá-las para outros arquivos.
- Animações respeitam a opção "reduzir movimento" do sistema.
