# Pesquisa: Cabeçalho e rodapé das telas autenticadas

Fontes: Figma (página "Aulas", nós 3:247 "Cabeçalho" e 3:180 "Rodapé"; metadados da página
"Boletim", nó 1:3), `docs/figma/aulas.png`, `docs/requisitos.md`, `docs/responsaveis.json`.
Frame de referência: 414 × 736.

## R1. Tokens do Figma

**Cabeçalho (nó 3:247, altura 177)**

| Elemento | Valor |
|---|---|
| Barra "Ações" | fundo `#000000`, altura 48, largura total |
| Logo | 100 × 16, 16 da esquerda, 16 do topo; mesmo PNG do login |
| "TROCAR PERFIL" | Montserrat Regular 12, branco, topo 16, margem direita 16 |
| "SAIR" + ícone | frame 3:908; no PNG, mesmo estilo de "TROCAR PERFIL", 24 de distância dele; ícone 10 × 10 (P2) |
| Saudação | "Olá, " Montserrat Regular 24 + primeiro nome Montserrat Bold 24, branco, centro, topo 64 |
| Nome do aluno | Montserrat Medium 16, branco, centro, topo 129 |
| Linha do aluno | Montserrat Regular 16, branco, centro, topo 157 |

**Conteúdo**: título "AGENDA" / "BOLETIM" centralizado, topo 241 (64 abaixo do cabeçalho),
turquesa `#29F4D5` no PNG; provisoriamente Montserrat Bold 20, a confirmar (P2).

**Rodapé (nó 3:180)**

| Elemento | Valor |
|---|---|
| Fundo | `#262626`, altura 64, largura total |
| Abas | duas metades iguais; ícone e rótulo centralizados em cada metade |
| Ícone | 24 × 24, 11 do topo do rodapé |
| Rótulo | Montserrat Bold 10, 4 abaixo do ícone |
| Ativa | ícone e rótulo `#29F4D5` |
| Inativa | ícone e rótulo `#FFFFFF` |

Variantes de "Ações" no Figma: só "SAIR" (1 aluno), "TROCAR PERFIL" + "SAIR" (mais de um) e só
o logo (17:2, usada fora da casca; não entra nesta feature).

- **Decisão**: tokens novos no tema: cor `tabBarBackground` (`#262626`); espaçamentos 4, 8, 11,
  16, 24 e 64; tamanhos `actionsBarHeight` 48, `tabBarHeight` 64, `tabIcon` 24, `actionIcon`
  10, `headerLogoWidth` 100, `headerLogoHeight` 16; variantes de texto `action`, `greeting`,
  `greetingName`, `studentName`, `studentInfo`, `pageTitle`, `tabLabel`.
- **Motivo**: princípio III, nenhum valor literal nos componentes.
- **Alternativas**: reaproveitar a escala do login (32/40/48) não cobre as medidas da casca.

## R2. Ícones do rodapé e de "SAIR"

Os SVGs do Figma têm uma cor só (calendário `#29F4D5`, documento branco).

- **Decisão (P1, aprovada em 2026-12-17)**: rasterizar cada SVG do Figma para PNG @1x, @2x e @3x, sem alterar o
  desenho, e colorir com `tintColor` pela aba ativa/inativa.
- **Motivo**: sem dependência nativa nova (princípio VII); `tintColor` cobre os dois estados
  com um arquivo só; o build SPM fica como está.
- **Alternativas**: `react-native-svg` mantém o vetor, mas adiciona uma lib nativa e um
  transformador do Metro; dois PNGs por estado duplicariam assets.

## R3. Navegação entre abas

- **Decisão**: estado local `aba` (`'agenda' | 'boletim'`) na `AuthenticatedShell`; começa em
  `'agenda'` (primeiro frame do Figma). Sem biblioteca de navegação.
- **Motivo**: duas abas fixas, sem pilha nem deep link; o login já troca telas por estado.
- **Alternativas**: React Navigation (bottom tabs) traz 3 a 4 pacotes nativos para duas abas.
- **Android, botão voltar**: comportamento padrão do sistema (sai do app). A spec não pede
  outra coisa.

## R4. Aluno selecionado e persistência

- **Decisão**: `SelectedStudentContext` com `useReducer`, montado só com sessão válida.
  Persistência em AsyncStorage (banco `fiap-school`, chave `alunoSelecionado`, valor
  `{"responsavelId":n,"rm":n}`). Ao restaurar: se o `responsavelId` bate e o `rm` existe na
  lista do responsável, usa esse aluno; senão aplica FR-008/FR-009.
- **Regra provisória (FR-009)**: sem seleção lembrada, seleciona o primeiro aluno da lista.
  Fica numa função `selecaoInicial` que a 005 troca pela tela de seleção.
- **Sair (FR-012)**: `signOut` do `AuthContext` apaga `session` e `alunoSelecionado`.
- **Motivo**: princípio VI (só ids); reducer testável isolado.
- **Alternativas**: guardar o aluno dentro de `session` mistura duas responsabilidades.

## R5. Fonte Montserrat Bold

- **Decisão**: adicionar `Montserrat-Bold.ttf` do mesmo repositório oficial da 001
  (JulietaUla/Montserrat) e ligar com `npx react-native-asset`.
- **Motivo**: saudação e rótulos do rodapé usam Bold no Figma.

## R6. Animações (FR-010)

- Troca de aba: conteúdo entra com `FadeIn` de 200 ms; ícone e rótulo mudam de cor com
  `withTiming` de 200 ms. A cor começa a mudar no mesmo quadro do toque (SC-004).
- Dados do aluno: bloco do aluno entra com `FadeIn` de 300 ms, com `key` = `rm` (anima quando
  o aluno muda).
- Todas com `reduceMotion: ReduceMotion.System` e ≤ 400 ms (princípio IV).

## R7. Layout e área segura

- A barra "Ações" fica abaixo do inset superior; a área do inset recebe o fundo preto.
- O rodapé tem 64 de altura mais o inset inferior, com o mesmo fundo `#262626`.
- Nomes longos (Casos de Borda): textos do cabeçalho com `numberOfLines={1}` e
  `adjustsFontSizeToFit` só no nome; ações com largura fixa à direita, logo à esquerda.
- Ícone de "SAIR": até P2, o botão mostra só o texto "SAIR".

## R8. Acessibilidade

- "TROCAR PERFIL", "SAIR" e as abas com `accessibilityRole="button"`/`"tab"` e
  `accessibilityState={{ selected }}` nas abas.
- Área de toque mínima de 44 × 44 com `hitSlop`, sem mudar o visual.

## R9. Remoção da tela provisória

- `src/features/provisional/` sai; a decisão D1 da 001 (research R6) passa a "substituída pela feature 002".

## R10. Testes

- Unidade: `selectedStudentReducer`, `selecaoInicial`, `selectedStudentStorage`.
- Componente: `Header` (Gustavo e Adelaide: textos, presença de "TROCAR PERFIL"), `TabBar`
  (troca e `selected`).
- Fluxo (`App.test.tsx`): login → AGENDA com Rafael; tocar BOLETIM; SAIR → login e chaves
  apagadas; reabrir com aluno lembrado.

## R11. Decisões provisórias da casca (aceitas em 2026-12-19)

Contexto: as features 003, 004 e 005 ainda não existiam, e o limite do Figma MCP impediu ler o
frame 3:908 (ícone de "SAIR") e o estilo do título (P2).

- **Navegação por estado**: troca entre AGENDA e BOLETIM é estado local da casca, sem
  biblioteca de navegação; o voltar do Android segue o padrão do sistema (sai do app).
- **Seleção provisória**: com mais de um aluno, entra o primeiro da lista e "TROCAR PERFIL"
  aparece sem ação, até a 005 (FR-009).
- **Valores fora do Figma (P2)**: título "AGENDA" / "BOLETIM" em Montserrat Bold 20 `primary`
  (lido do PNG); 24 entre "TROCAR PERFIL" e "SAIR" (medido no PNG); "SAIR" sem o ícone 10 × 10.
- **Consequências**: substitui a tela provisória da 001 (research R6 da 001); a 005 troca a
  seleção provisória; os valores de P2 DEVEM ser conferidos na comparação com o Figma (T031)
  antes do merge. Biblioteca de navegação só entra se uma feature precisar de pilha de telas.

## Referências

- Restyle: https://shopify.github.io/restyle/
- Reanimated, animações de layout: https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations
- Reanimated, `ReduceMotion`: https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility
- Image `tintColor`: https://reactnative.dev/docs/image#tintcolor
- Imagens por densidade (@2x/@3x): https://reactnative.dev/docs/images#static-image-resources
- Safe area: https://appandflow.github.io/react-native-safe-area-context/
- AsyncStorage v3: https://react-native-async-storage.github.io/async-storage/

## Conferência com o Figma (2026-12-19)

Valores lidos dos nós do arquivo do Figma (Plugin API no navegador; o MCP do Figma estava sem cota).

- Cabeçalho, título e rodapé batem: "Olá," Regular 24 + nome Bold 24, aluno Medium 16, linha Regular 16, TROCAR PERFIL Regular 12, título Montserrat Bold 20 (P2 do título resolvida), rótulos do rodapé Bold 10.
- O Figma não tem "SAIR" no cabeçalho; o botão vem do requisito de logout e segue o estilo de TROCAR PERFIL (sem ícone).
