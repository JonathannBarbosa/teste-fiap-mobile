# Documentação técnica: FIAP School Mobile

Versão 1.0.0, 20/12/2026. Estrutura do [arc42](https://arc42.org) (12 seções), com a norma ISO de
referência indicada em cada uma:

| Norma | Uso neste documento |
|---|---|
| ISO/IEC/IEEE 42010 (descrição de arquitetura) | partes interessadas, visões (contexto, blocos, execução, implantação) e decisões (seções 3 a 7 e 9) |
| ISO/IEC/IEEE 29148 (engenharia de requisitos) | requisitos rastreáveis do PDF até a spec e o teste (seção 1.4) |
| ISO/IEC 25010 (modelo de qualidade de produto) | metas e cenários de qualidade (seções 1.2 e 10) |
| ISO/IEC/IEEE 12207 (processos de ciclo de vida) | processo de desenvolvimento por especificação (seção 8.6) |
| ISO/IEC/IEEE 29119 (teste de software) | estratégia, níveis e cobertura de testes (seção 8.5) |

Os detalhes de cada funcionalidade (requisitos, decisões, tarefas) estão em `specs/<nnn-nome>/`.
Este documento é a visão de conjunto e aponta para eles.

## 1. Introdução e metas

### 1.1 Objetivo

App para os responsáveis dos alunos da FIAP School acompanharem as aulas do dia e o boletim
anual (notas e faltas), seguindo o layout do Figma e os dados do JSON do teste.

### 1.2 Metas de qualidade (ISO/IEC 25010)

| Prioridade | Característica | Meta |
|---|---|---|
| 1 | Adequação funcional | Todos os requisitos do PDF atendidos, rastreáveis até spec e teste (1.4). |
| 2 | Usabilidade e acessibilidade | Fiel ao Figma; leitor de tela, fonte grande e "reduzir movimento" respeitados. |
| 3 | Eficiência de desempenho | Animações na UI thread (Reanimated), sem travar a navegação. |
| 4 | Segurança | Cada responsável vê só os próprios dados; nada sensível em texto puro no aparelho. |
| 5 | Manutenibilidade | Código por funcionalidade, TypeScript strict, 250 testes e 94% de cobertura de linhas. |
| 6 | Portabilidade | Mesmo código em iOS e Android, validado nos dois. |

### 1.3 Partes interessadas (ISO/IEC/IEEE 42010)

| Parte | Interesse |
|---|---|
| Responsável (usuário) | Ver aulas e boletim de cada filho com poucos toques. |
| Avaliadores da FIAP | Requisitos do PDF, fidelidade ao Figma, qualidade do código e do processo. |
| Time de design | Medidas, cores, fontes e assets do Figma respeitados. |
| Quem mantiver o código | Estrutura previsível, decisões registradas e testes. |

### 1.4 Rastreabilidade dos requisitos (ISO/IEC/IEEE 29148)

| Requisito do PDF | Spec | Testes principais |
|---|---|---|
| Login com CPF e senha, máscara, erro, sem recuperação de senha | [001](../specs/001-login/spec.md) | `LoginScreen`, `cpf`, `authenticate` |
| Manter sessão e abrir em Aulas | [001](../specs/001-login/spec.md) | `sessionStorage`, `App` |
| Cabeçalho (responsável, aluno, trocar, sair) e rodapé | [002](../specs/002-cabecalho-rodape/spec.md) | `Header`, `TabBar` |
| Aulas do dia e navegação entre dias | [003](../specs/003-agenda/spec.md) | `DaySelector`, `LessonList`, `dates` |
| Boletim com ano, turma, trimestres, notas e faltas | [004](../specs/004-boletim/spec.md) | `TrimesterCard`, `SubjectRow`, `boletim-format` |
| Bônus: anos anteriores | [004](../specs/004-boletim/spec.md) (história 3) | `YearSelector` |
| Escolha do aluno (fora do rodapé, oculta com um aluno) | [005](../specs/005-selecionar-aluno/spec.md) | `StudentSelectScreen`, `selectedStudent` |
| Animações em todas as telas | 001 a 006 (requisito de cada spec) e [009](../specs/009-melhorias/spec.md) (FR-026 a FR-031) | `TrimesterReveal`, `TrimesterCard`, `revelar` |
| Desenvolvido com IA e SDD | `.specify/`, `AGENTS.md`, `CLAUDE.md`, `.claude/skills`, `specs/` | — |
| Tecnologias: React Native CLI, TypeScript, Restyle, yarn | seção 2 (restrições) | `tsc`, `lint` |
| Extra: splash screen | [006](../specs/006-splash-screen/spec.md) | `App` |
| Extra: cenários de erro | [007](../specs/007-cenarios-de-erro/spec.md) | `missing-data`, `data-error` |
| Extra: Firebase com login por e-mail | [008](../specs/008-firebase/spec.md) | `firebase`, `dataSource`, `LoginScreenEmail` |
| Extra: testes unitários | todas | 31 suítes, 250 testes |
| Entrega: README com instalação e dependências, fotos e vídeos | `README.md` | — |
| Entrega: funcionar em iOS e Android | quickstart de cada spec | validado no iPhone 17 e no emulador Android API 37 |
| Entrega: repositório público e link por e-mail | — | repositório público desde 20/12/2026; e-mail com o link e este PDF enviado pelo responsável |

Além do PDF: melhorias de uso e acessibilidade ([009](../specs/009-melhorias/spec.md), 32
requisitos) e dados sem internet ([010](../specs/010-dados-offline/spec.md)).

## 2. Restrições

| Tipo | Restrição | Origem |
|---|---|---|
| Técnica | React Native CLI (sem Expo), TypeScript, `@shopify/restyle`, yarn | PDF |
| Técnica | iOS com Swift Package Manager (padrão do RN 0.89), sem CocoaPods | versão do RN |
| Técnica | Dependências só as necessárias, cada uma justificada | PDF e constituição, princípio VII |
| Design | Figma como fonte de verdade; acréscimos só com aprovação registrada | constituição, princípio III |
| Processo | Nada implementado sem spec aprovada; lacunas são perguntadas, nunca inventadas | constituição, princípio I |
| Funcional | Sem recuperação de senha nem cadastro | PDF |

## 3. Contexto e escopo

```mermaid
flowchart LR
  R([Responsável]) -->|toques| APP[App FIAP School<br/>iOS e Android]
  APP -->|modo JSON| JSON[(docs/responsaveis.json<br/>no pacote do app)]
  APP -->|modo Firebase| AUTH[Firebase Authentication]
  APP -->|modo Firebase| FS[(Cloud Firestore<br/>responsaveis/uid)]
  APP --> KC[(Keychain / Keystore<br/>cópia offline)]
  APP --> AS[(AsyncStorage<br/>sessão e preferências)]
  SEED[scripts/seed-firebase.mjs<br/>máquina do desenvolvedor] -->|admin| AUTH
  SEED -->|admin| FS
```

- **Modo JSON** (padrão, sem `.env`): dados e login por CPF a partir do JSON do teste. Nenhum
  serviço externo.
- **Modo Firebase** (com `.env`): login por CPF ou e-mail no Firebase Authentication e dados no
  Firestore, um documento por conta. O app só lê; quem grava é o seed, com credencial de
  administrador que fica na máquina do desenvolvedor.

## 4. Estratégia da solução

| Problema | Decisão | Onde está registrada |
|---|---|---|
| Duas fontes de dados | Uma interface (`dataSource.ts`) escolhe JSON ou Firebase pelo `.env`; as telas não sabem qual é | 008 research R8 |
| Navegação simples (login, 2 abas, modal) | Sem biblioteca de navegação: a tela vem do estado (`AuthContext`), abas e modal são componentes | 002 research R3 |
| Tema do Figma | Tokens de cor, espaço, tamanho e texto no Restyle (`theme.ts`) | 001 research |
| Animações fluidas | Reanimated 4 (UI thread), todas com `ReduceMotion.System` | constituição, princípio IV |
| Sessão | JSON: só o id do responsável no AsyncStorage. Firebase: persistência do próprio SDK | 001 FR-010, 008 R2 |
| Sem internet | Cópia criptografada do último documento lido (Keychain/Keystore) | 010 R1 |
| Erros inesperados | `ErrorBoundary` com "TENTAR NOVAMENTE" | 009 FR-007 |

## 5. Visão de blocos

```mermaid
flowchart TB
  App[App.tsx<br/>splash, ErrorBoundary, providers] --> Auth
  App --> Shell
  subgraph Auth[features/auth]
    LS[screens: Login, abas CPF/E-MAIL, erro de dados]
    AC[state: AuthContext]
    DS[data: dataSource, firebase, responsaveis, cacheSeguro]
    DOM[domain: authenticate, cpf, email]
    SES[session: sessão, tipo de login]
  end
  subgraph Shell[features/shell]
    SH[AuthenticatedShell, Header, TabBar, PageTitle]
  end
  Shell --> Agenda[features/agenda<br/>DaySelector, LessonList, EmptyDay]
  Shell --> Boletim[features/boletim<br/>YearSelector, TrimesterCard, SubjectRow]
  Shell --> Student[features/student<br/>seleção e aluno lembrado]
  Auth --> Comp[components<br/>Box, Text, campo, botão, mensagens]
  Shell --> Comp
  Comp --> Theme[theme.ts<br/>tokens do Figma]
```

| Bloco | Responsabilidade |
|---|---|
| `features/auth` | Login, sessão, escolha e leitura da fonte de dados, cópia offline. |
| `features/shell` | Casca autenticada: cabeçalho, título, rodapé, confirmação de saída. |
| `features/agenda` | Seletor de dia, aulas do dia, dia sem aulas. |
| `features/boletim` | Seletor de ano, trimestres, disciplinas, ordenação. |
| `features/student` | Aluno selecionado (lembrado no aparelho) e tela de escolha. |
| `components` | Componentes visuais reutilizados, todos sobre o tema. |
| `theme` | Única fonte de cores, espaços, tamanhos e tipografia. |

Regra de dependência: telas usam `domain` e `data` por funções; `domain` não depende de React
nem de armazenamento. Validação dos dados (JSON ou Firestore) fica em `responsaveis.ts`.

## 6. Visão de execução

### 6.1 Abertura do app

```mermaid
sequenceDiagram
  participant U as Responsável
  participant A as App
  participant C as AuthContext
  participant D as dataSource
  U->>A: abre o app (splash nativa)
  A->>C: restaurar sessão
  alt modo JSON
    C->>D: ler id salvo e buscar no JSON
  else modo Firebase
    C->>D: sessão do Firebase e documento do Firestore
    D-->>C: sem rede: cópia offline da mesma conta
  end
  C-->>A: autenticado ou não
  A->>U: esconde a splash (fade) e mostra Login ou Aulas
```

### 6.2 Login

1. O responsável escolhe CPF ou e-mail (abas só no modo Firebase) e digita a senha.
2. `dataSource.entrar` autentica no JSON ou no Firebase. No Firebase, o CPF vira o e-mail interno
   da conta (`<cpf>@cpf.fiapschool.app`), sem consulta pública de CPF para e-mail.
3. Falha: mensagem única do Figma, sem indicar o campo errado; bloqueio por excesso de tentativas
   tem mensagem própria.
4. Sucesso: com um aluno, abre Aulas; com mais de um e nenhum lembrado, abre a escolha do aluno.

### 6.3 Sair

"SAIR" pede confirmação. Confirmado, apaga sessão, aluno lembrado e cópia offline. O voltar do
Android nunca encerra a sessão.

## 7. Visão de implantação

| Item | iOS | Android |
|---|---|---|
| Identificador | `com.fiapschool` | `com.fiapschool` |
| Nome exibido | FIAP School | FIAP School |
| Dependências nativas | Swift Package Manager | Gradle |
| Cópia offline | Keychain, `WHEN_UNLOCKED_THIS_DEVICE_ONLY` | AES-GCM com chave no Keystore |
| Rede em release | ATS sem exceções arbitrárias | tráfego sem criptografia bloqueado |
| Backup | — | `allowBackup="false"` |
| Ícone | `AppIcon.png` 1024 universal | adaptativo (`mipmap-anydpi-v26`) e versões por densidade |
| Tema nativo | escuro (sistema) | `Theme.AppCompat.NoActionBar`, menu `#262626` e acento turquesa |

Firebase: projeto com Authentication (e-mail e senha, cadastro público desligado) e Firestore com
as regras de `firestore.rules`. Passo a passo no README.

## 8. Conceitos transversais

### 8.1 Design e tema

Todas as medidas, cores e fontes vêm do Figma, lidas nos nós do arquivo e registradas no
`research.md` de cada spec (seção "Conferência com o Figma"). Componentes usam só tokens do tema.
Acréscimos ao Figma aprovados: abas CPF / E-MAIL (modo Firebase), barra VER TODAS / ordenar no
trimestre aberto, "VER PRÓXIMO DIA COM AULAS", três pontos no botão durante o login e o ícone do
app (FIAP SCHOOL no fundo preto).

### 8.2 Animação

Reanimated 4 em todas as telas, na thread de interface: entrada escalonada do login, traço das
abas, linha dos campos, três pontos no botão durante o login, abertura de listas, disciplinas em
cascata ao abrir o trimestre, lista que encolhe ao fechar, linhas que deslizam ao abrir uma
disciplina, fade na troca de ano e de aluno, troca de título e fade da splash. Todas respeitam
"reduzir movimento" do sistema. As propostas de animação foram avaliadas pelo responsável em
duas rodadas (009 research R18 e R19).

### 8.3 Acessibilidade

Rótulos e papéis em todos os controles; leitura completa da disciplina ("Matemática I, nota 7,5,
2 faltas"); resumo do dia na agenda; seletores anunciados como lista de escolha; troca de aluno
anunciada; textos crescem com a fonte do sistema sem cortar.

### 8.4 Segurança (ISO/IEC 25010, característica segurança)

| Controle | Implementação |
|---|---|
| Isolamento de dados | Regra do Firestore: cada conta lê só `responsaveis/{uid}`; o app não grava |
| Contas | Cadastro público desligado; só o seed cria contas |
| Senhas | O seed cria as contas com senhas próprias de `.senhas-firebase.json`, fora do git, para que as do JSON (no pacote do app) não as abram. No projeto `teste-fiap-aluno` o seed novo não foi rodado: as contas seguem com as senhas do JSON, decisão do responsável por serem dados fictícios (008 R9) |
| Dados no aparelho | Sessão JSON guarda só o id; cópia offline criptografada e apagada no SAIR |
| Mensagens | Erro de login não revela qual campo está errado nem se a conta existe |
| Segredos | `.env` fora do git; contém só a configuração pública do Firebase |

Auditoria de segurança feita em 20/12/2026; a única falha encontrada (senhas do JSON abrindo as
contas do Firebase) foi corrigida. Itens a conferir fora do repositório: restrição da chave de API
aos apps, proteção contra enumeração de e-mail e App Check.

### 8.5 Testes (ISO/IEC/IEEE 29119)

| Nível | O que cobre | Ferramenta |
|---|---|---|
| Unidade | Domínio (CPF, e-mail, autenticação), formatação de datas e boletim, validação dos dados | Jest |
| Componente | Telas e componentes com interação (toques, voltar do Android, leitor de tela) | Testing Library |
| Integração | Fluxos do `App` (login, sessão, troca de aluno, erros), com Firebase simulado | Jest + mocks |
| Sistema (manual) | Roteiros do `quickstart.md` de cada spec no iPhone 17 e no emulador Android API 37 | simulador e emulador |

Resultado em 20/12/2026: 31 suítes, 250 testes, todos passando; cobertura de 94,34% das
instruções, 89,72% das ramificações, 91,07% das funções e 94,49% das linhas. Fora da cobertura
automática: o SDK real do Firebase e o layout nativo, validados nos aparelhos.

Portões de qualidade antes de cada commit: `yarn tsc --noEmit`, `yarn lint` e `yarn test`.

### 8.6 Processo de desenvolvimento (ISO/IEC/IEEE 12207)

Spec-Driven Development com o GitHub Spec Kit. Cada funcionalidade passa por:

| Processo 12207 | Etapa do Spec Kit | Artefato |
|---|---|---|
| Definição de requisitos | `/speckit-specify`, `/speckit-clarify` | `spec.md` |
| Definição de arquitetura e projeto | `/speckit-plan` | `plan.md`, `research.md`, `data-model.md`, `contracts/` |
| Implementação | `/speckit-tasks`, `/speckit-implement` | `tasks.md`, código e testes |
| Verificação | `/speckit-analyze`, testes, quickstart | `checklists/`, `quickstart.md` |
| Gestão de configuração | Conventional Commits citando a spec | histórico do git |

Princípios do projeto em `.specify/memory/constitution.md`; instruções para qualquer agente de IA
em `AGENTS.md` (importado pelo `CLAUDE.md`); comandos do Spec Kit em `.claude/skills`, e para outras
ferramentas via `specify integration install <nome>`.

## 9. Decisões de arquitetura

As decisões ficam no `research.md` de cada spec, no formato Decisão / Motivo / Alternativas. As
principais:

| Decisão | Motivo | Registro |
|---|---|---|
| Sem biblioteca de navegação | Fluxo pequeno; menos dependências | 002 R3 |
| AsyncStorage v3 com banco próprio | Sessão, aluno e preferências no mesmo lugar | 001 research |
| SDK JS do Firebase, sem módulo nativo | Sem configuração nativa extra | 008 R1 |
| Duas contas por responsável (e-mail e CPF) | Login por CPF sem consulta pública de CPF | 008 spec, esclarecimentos |
| Seed com senhas próprias | Senhas do JSON vão no pacote do app | 008 R9 |
| Cópia offline no Keychain/Keystore | Criptografia do próprio sistema | 010 R1 |
| Menu nativo para ordenar | Comportamento padrão de cada sistema | 009 R13 |
| Abas sublinhadas no login | Clareza; padrão do app da FIAP | 009 R17 |
| Linhas de lista com a altura do Figma | Área de toque maior mudaria o espaçamento do Figma | 009 R16 |
| Sem recuperação de senha | Proibida pelo PDF | 001 FR-011, 009 R17 |

## 10. Requisitos de qualidade

### 10.1 Cenários (ISO/IEC 25010)

| Característica | Cenário | Resposta esperada |
|---|---|---|
| Adequação funcional | Responsável com dois alunos troca de aluno | Cabeçalho, agenda e boletim mostram o novo aluno |
| Usabilidade | Abre um trimestre com 12 disciplinas | A tela rola até as disciplinas; VER TODAS abre todas |
| Acessibilidade | Usa VoiceOver ou TalkBack no boletim | Ouve disciplina, nota e faltas juntas |
| Desempenho | Abre e fecha listas repetidamente | Animação fluida, sem travar toques |
| Confiabilidade | Abre o app sem internet (Firebase) | Vê os últimos dados salvos |
| Confiabilidade | Erro inesperado numa tela | Tela de erro com TENTAR NOVAMENTE, sem fechar o app |
| Segurança | Outra pessoa tenta ler o documento de outra conta | Firestore nega pela regra |
| Manutenibilidade | Trocar o JSON por outra fonte | Só `dataSource` e `responsaveis` mudam |
| Portabilidade | Mesmo código em iOS e Android | Validado no iPhone 17 e no emulador API 37 |

## 11. Riscos e dívidas técnicas

| Item | Impacto | Tratamento |
|---|---|---|
| No modo JSON a autenticação é toda no aparelho | Aceitável só como teste; não protege dados reais | Usar o modo Firebase ou uma API |
| Token de sessão do Firebase no AsyncStorage | Entra no backup do iOS | Padrão do SDK; avaliar persistência criptografada |
| App Check não configurado | Outros clientes podem usar a chave de API | Ativar App Check antes de produção |
| Abrir sem internet não testado no iOS | Validado no Android e por testes | Testar num build release |
| Campo de senha sem `secureTextEntry` (asteriscos desenhados por cima, 001 R9b) | Serviços de acessibilidade e automação leem o valor digitado | Aceito pelo responsável para manter os asteriscos do Figma (001 R9b, 2026-12-20) |
| Área de toque das listas menor que 44 | Mais difícil para algumas pessoas | Exige mudar o espaçamento do Figma (decisão do design) |

## 12. Glossário

| Termo | Significado |
|---|---|
| Responsável | Pessoa que entra no app e acompanha um ou mais alunos |
| RM | Registro de matrícula do aluno |
| Turma | Ex.: 7EF (7º ano do ensino fundamental), 2EM (2º ano do ensino médio) |
| Trimestre | Período do boletim com notas e faltas por disciplina |
| Modo JSON / modo Firebase | Fonte de dados escolhida pela presença do `.env` |
| SDD | Spec-Driven Development: especificação aprovada antes do código |
| Seed | Script que cria as contas e os documentos no Firebase |
