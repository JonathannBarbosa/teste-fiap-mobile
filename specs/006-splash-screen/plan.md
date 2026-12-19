# Plano de Implementação: Splash screen

**Branch**: `feat/sdd-specs` | **Data**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

## Resumo

Splash nativa com a "Capa" do Figma (logo "FIAP" no preto) via `react-native-bootsplash`, escondida
com fade quando a sessão termina de ser lida.

## Contexto Técnico

**Linguagem/Versão**: TypeScript 6, Swift (SceneDelegate), Kotlin (MainActivity), RN 0.89.1

**Dependências Principais**: nova: `react-native-bootsplash` 7.4.1 (aprovada no clarify).

**Testes**: Jest com mock da biblioteca.

**Plataforma Alvo**: iOS (SPM) e Android.

**Metas de Desempenho**: até 500 ms a mais até a primeira tela (SC-002).

**Restrições**: fade ≤ 400 ms; sem fade com "Reduzir movimento".

## Constitution Check

| Princípio | Situação |
|---|---|
| I. Fontes de verdade | OK com ressalva: logo e tamanho provisórios até o export da "Capa" (P1, P2). |
| II. Stack | OK. Dependência nova aprovada; compatível com SPM (R1). |
| III. Design | OK. Só fundo e logo do Figma. |
| IV. Performance e animação | OK. Fade nativo ~220 ms; respeita "Reduzir movimento" (R4). |
| V. Qualidade | OK. Teste do `hide` (R5). |
| VI. Segurança | OK. Nada de dados. |
| VII. Simplicidade | OK. `hide` simples, sem animação extra. |

## Pendências para aprovação

- **P1** (R2): exportar o logo "FIAP" da "Capa" em SVG para `docs/figma/logo-fiap.svg`.
- **P2** (R2): tamanho do logo na "Capa" (provisório 182 dp).

## Estrutura

```text
src/assets/bootsplash/                 # gerado (logo em todas as densidades)
ios/FiapSchool/BootSplash.storyboard   # gerado
ios/FiapSchool/SceneDelegate.swift     # initWithStoryboard
ios/FiapSchool/Info.plist              # UILaunchStoryboardName
android/app/src/main/res/...           # gerado (BootTheme, drawables)
android/app/src/main/java/.../MainActivity.kt  # RNBootSplash.init
App.tsx                                # hide ao sair de restoring
jest.setup.ts                          # mock
```

## Matriz de Rastreabilidade

| Requisito | Spec | Onde | Tasks | Teste |
|---|---|---|---|---|
| FR-001 | US1 c1 | assets gerados, SceneDelegate, MainActivity | T001–T005 | quickstart 1, 2 |
| FR-002 | US1 c1 | BootTheme, storyboard, tela preta de restoring | T003–T005 | quickstart 1, 2 |
| FR-003 | US1 c2 | App.tsx | T006, T007 | `App.test.tsx` |
| FR-004 | US1 c2 | App.tsx | T006, T007 | `App.test.tsx` |
| FR-005 | US1 c3 | App.tsx | T006, T007 | `App.test.tsx`, quickstart 4 |
| FR-006 | Conformidade visual c1 | assets | T002, T010 | quickstart 6 |
| SC-001 | — | nativo | T008, T009 | quickstart 1, 2 |
| SC-002 | — | nativo | T008, T009 | quickstart 5 |

## Complexity Tracking

Sem violações.
