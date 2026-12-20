# Plano de Implementação: Cabeçalho e rodapé das telas autenticadas

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-17 | **Spec**: [spec.md](./spec.md)

**Entrada**: especificação em `specs/002-cabecalho-rodape/spec.md`

## Resumo

Casca das telas autenticadas: cabeçalho (barra "Ações" com logo, "TROCAR PERFIL" e "SAIR";
saudação; dados do aluno) e rodapé com as abas "AGENDA" e "BOLETIM". As telas de aulas e
boletim mostram só o título até as features 003 e 004 (FR-013). A casca substitui a tela
provisória do login (research R6 da 001). O aluno selecionado vive num Context próprio, é lembrado no
AsyncStorage e apagado ao sair. Enquanto a feature 005 não existe, o primeiro aluno é
selecionado e "TROCAR PERFIL" não tem ação (FR-009). Troca de aba por estado, sem biblioteca
de navegação.

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6 (`strict`), React 19.3, React Native CLI 0.89.1

**Dependências Principais**: as da 001 (Restyle, Reanimated 4.8.1, AsyncStorage 3.2.1,
safe-area-context). Nenhuma dependência de runtime nova (ver [research.md](./research.md) R2
e R3).

**Armazenamento**: AsyncStorage, banco `fiap-school`: chave `session` (001) e chave nova
`alunoSelecionado` com `{ responsavelId, rm }`.

**Testes**: Jest 29 + `@testing-library/react-native` 14.

**Plataforma Alvo**: iOS (simulador, SPM) e Android (emulador).

**Tipo de Projeto**: app mobile (projeto único).

**Metas de Desempenho**: resposta visual ao toque na aba em até 100 ms (SC-004); animações a
60 fps na UI thread.

**Restrições**: só tokens do tema nos componentes; animações ≤ 400 ms com
`ReduceMotion.System`; nenhum dado além de `responsavelId` e `rm` persistido.

**Escala/Escopo**: 2 responsáveis, 3 alunos; 1 casca + 2 telas só com título.

## Constitution Check

*GATE: antes da Fase 0 e de novo após a Fase 1.*

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK. Medidas, cores e fontes do Figma (R1). Duas lacunas do Figma ficam como pendências P1 e P2, sem invenção. |
| II. Stack | OK. Sem dependência nova; fonte Montserrat Bold vem do mesmo repositório da 001. |
| III. Design | OK. Tokens novos no tema (R1); ícones são os assets do Figma (R2). |
| IV. Performance e animação | OK. Reanimated, ≤ 400 ms, `ReduceMotion.System` (R6). |
| V. Qualidade | OK. Testes de reducer, armazenamento, cabeçalho, rodapé e fluxo do app (R10). |
| VI. Segurança | OK. Persiste só `responsavelId` e `rm`; apagado ao sair (R4). |
| VII. Simplicidade | OK. Navegação por estado (R3, R11); ícones em PNG com `tintColor`, sem `react-native-svg` (R2). |

Pós-design: sem violações. Sem itens em Complexity Tracking.

## Pendências para aprovação

> Situação em 2026-12-20: todas resolvidas. As decisões finais, com os valores e os assets
> exportados do Figma, estão em [research.md](./research.md), seção "Conferência com o Figma".

- **P1** (R2): aprovado em 2026-12-17. Ícones do rodapé como PNG rasterizado do SVG do Figma
  (@1x/@2x/@3x), coloridos por `tintColor`.
- **P2** (R1, R7): em aberto. O limite do Figma MCP (plano Starter) bloqueou o frame 3:908.
  Faltam o ícone ao lado de "SAIR" (10×10) e o estilo exato do título. Até o responsável do
  projeto exportar o ícone para `docs/figma/` e confirmar a fonte, "SAIR" aparece só com o texto
  e o título usa Montserrat Bold 20 turquesa, leitura do PNG a confirmar na comparação final.

## Estrutura do Projeto

### Documentação (desta feature)

```text
specs/002-cabecalho-rodape/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── selected-student.md
│   └── shell-ui.md
└── tasks.md            # /speckit-tasks
```

### Código-fonte

```text
App.tsx                                   # Root: signedIn -> SelectedStudentProvider + AuthenticatedShell
src/theme/theme.ts                        # tokens novos (R1)
src/assets/fonts/Montserrat-Bold.ttf      # nova (R5)
src/assets/images/icon-agenda.png (+@2x, @3x)
src/assets/images/icon-boletim.png (+@2x, @3x)
src/assets/images/icon-sair.png (+@2x, @3x)   # depende de P2
src/features/auth/data/responsaveis.ts    # AlunoPublico; ResponsavelPublico.alunos
src/features/student/
├── selectedStudentStorage.ts             # chave alunoSelecionado
└── SelectedStudentContext.tsx            # reducer + provider + useSelectedStudent
src/features/shell/
├── AuthenticatedShell.tsx                # cabeçalho + conteúdo da aba + rodapé
├── Header.tsx                            # Ações + saudação + aluno
├── HeaderActions.tsx                     # logo, TROCAR PERFIL, SAIR
├── TabBar.tsx                            # rodapé
└── TabTitleScreen.tsx                    # título "AGENDA" / "BOLETIM" (FR-013)
src/features/provisional/                 # removida
__tests__/                                # testes novos (R10)
```

**Decisão de Estrutura**: pasta por feature, como na 001. A casca fica em `shell/`; o estado do
aluno em `student/`, que a 005 reaproveita.

## Matriz de Rastreabilidade

| Requisito | Onde | Tasks |
|---|---|---|
| FR-001 | AuthenticatedShell, Header | ver tasks.md |
| FR-002 | Header | ver tasks.md |
| FR-003 | HeaderActions | ver tasks.md |
| FR-004 | HeaderActions, AuthContext.signOut | ver tasks.md |
| FR-005 | TabBar | ver tasks.md |
| FR-006 | TabBar | ver tasks.md |
| FR-007 | tema, Header, TabBar, assets | ver tasks.md |
| FR-008 | SelectedStudentContext | ver tasks.md |
| FR-009 | SelectedStudentContext (provisório), HeaderActions | ver tasks.md |
| FR-010 | TabBar, AuthenticatedShell, Header | ver tasks.md |
| FR-011 | selectedStudentStorage, SelectedStudentContext | ver tasks.md |
| FR-012 | AuthContext.signOut + selectedStudentStorage | ver tasks.md |
| FR-013 | TabTitleScreen, remoção de provisional | ver tasks.md |
| SC-001 a SC-004 | testes e quickstart | ver tasks.md |

## Complexity Tracking

Sem violações.
