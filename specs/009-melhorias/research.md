# Pesquisa: Melhorias de uso

## R1. Confirmação de saída

- **Decisão**: `Alert.alert('Sair da conta?', undefined, [Cancelar (cancel), Sair (destructive)])`
  num helper `confirmarSaida(onSair)` em `src/features/shell/confirmarSaida.ts`. Alerta nativo
  não mexe no layout do Figma.
- **Voltar nas abas**: `BackHandler` na casca: BOLETIM → `setAba('agenda')` e `true`; AGENDA →
  `false` (padrão do sistema). Com o Modal de troca aberto, o `onRequestClose` do Modal já fecha.

## R2. Puxar para atualizar

- **Decisão**: `RefreshControl` no `ScrollView` da casca, só com `modoDados() === 'firebase'`.
  Cores do tema: `tintColor`/`colors` = `primary`, fundo do Android = `surface`.
- **Releitura**: `recarregarFirebase()` em `dataSource.ts` relê `responsaveis/{uid}` do usuário
  atual; `AuthContext.refresh()` troca o responsável no estado (`SIGNED_IN`). O
  `SelectedStudentProvider` reage à troca do objeto e relê o aluno lembrado com os dados novos
  (mesma chave `id`, sem remontar).
- **Falha**: exceção ou documento ausente → alerta "Não foi possível atualizar. Tente novamente.";
  estado intacto.

## R3. Tentar novamente

- **ErrorBoundary**: classe em `src/components/ErrorBoundary.tsx`, dentro do `ThemeProvider` e
  em volta do `AuthProvider`; o botão troca a `key` do filho para remontar.
- **Restauração no Firebase**: `restaurar()` deixa de engolir o erro do Firestore; `AuthContext`
  ganha o estado `restoreError` e a ação `retryRestore()`. Sem usuário ou sem documento → `null`
  (login).
- **Visual**: `DataErrorScreen` ganha `onRetry?`; com ele, mostra o `PrimaryButton`
  "TENTAR NOVAMENTE" no rodapé, igual ao "FAZER LOGIN" do Figma.

## R4. Atalhos de navegação

- **Topo**: `TabBar` chama `onReselect` na aba ativa; a casca faz `scrollTo({ y: 0, animated: true })`
  no `ScrollView` (ref).
- **Lista de dias**: `aberto` sobe para a `AgendaScreen`. Uma camada `Pressable` transparente
  (`absolute`, `zIndex` 1) cobre a aba e fica abaixo do seletor (`zIndex` 2): toque fora fecha. No
  Android, um filho fora dos limites do pai não recebe toques, por isso a camada fica na
  `AgendaScreen` e não dentro do seletor. `BackHandler` registrado só com a lista aberta; o último
  registrado responde primeiro, antes do da casca.

## Validação (2026-12-20)

- Emulador Android API 37, modo Firebase: alerta de SAIR (Cancelar, voltar e toque fora cancelam),
  voltar com a lista aberta, toque fora da lista, puxar para atualizar (indicador turquesa sobre
  `surface`), voltar no BOLETIM vai à AGENDA. Voltar ao topo coberto por teste (o boletim fechado
  cabe na tela).
- Validado também pelo responsável do projeto em 2026-12-20.

## R5. Leitura completa da disciplina

- **Decisão**: `rotuloDisciplina` em `boletim/format.ts` monta o `accessibilityLabel` com o nome
  original (não em maiúsculas, que alguns leitores soletram). `accessibilityHint` diz o que o toque
  faz. A área de nota e faltas aberta fica oculta para o leitor (`accessibilityElementsHidden` e
  `importantForAccessibility="no-hide-descendants"`), porque o rótulo já a contém.

## R6. Rolar até o trimestre aberto

- **Decisão**: a casca passa `revelar(view)` por contexto (`shell/revelar.ts`). O cartão, ao abrir
  por toque, espera a animação (200 ms + 50), mede a si mesmo com `measureInWindow` e a casca rola
  `deslocamento(...)`: o necessário para o fim caber, limitado pelo topo do cartão menos 16.
- **Validação**: emulador Android, 3º trimestre do 2EM 2025 (12 disciplinas): rola e mostra todas.

## R7. Anunciar a troca de aluno

- **Decisão**: `AccessibilityInfo.announceForAccessibility("Mostrando Joana")` depois do `select`, na
  seleção após o login e no TROCAR PERFIL.

## R8. VER TODAS / FECHAR TODAS

- **Decisão**: substitui o toque longo proposto no artefato, que ninguém descobre. A primeira versão,
  numa linha entre o cartão e a lista, foi recusada pelo responsável. Final: ação no próprio
  cabeçalho do trimestre, à esquerda da seta, como ação da seção. Variante `actionAccent` (Montserrat
  Regular 12 das ações do cabeçalho, em `primary`). Fica num `Box` absoluto irmão do `Pressable` do
  cartão (não aninhado), para o leitor de tela e o toque serem separados; `hitSlop` leva a área a 44+.
  A casca recebe a lista inteira (`onSetAbertos`).
- **Fechar recolhe** (FR-015): o toque no cartão aberto remove a chave do trimestre e as das
  disciplinas dele.

## R9 - Resumo do dia na agenda (FR-016)

- **Decisão**: um `View` acessível de 1×1, absoluto no topo da lista, com o resumo como rótulo;
  cada aula vira um elemento só, com o hífen do horário trocado por "às".
- **Por quê**: o React Native não tem texto só para leitor de tela; um elemento sem área é
  ignorado, e 1×1 não aparece. Agrupar a lista inteira num elemento impediria navegar aula a aula.

## R10 - Gerenciador de senhas (FR-017)

- **Decisão**: CPF com `textContentType="username"` e `autoComplete="username"`; e-mail com
  `textContentType="username"` e `autoComplete="email"`; senha com `autoComplete="current-password"`;
  `importantForAutofill="yes"` nos três. Antes, o CPF desligava o preenchimento.
- **Observação**: o CPF guardado com máscara passa por `onlyDigits`, como na digitação.

## R11 - Lembrar o tipo de login (FR-018)

- **Decisão**: chave `tipoLogin` no AsyncStorage do app, gravada só após login com sucesso.
  Se o responsável tocar no seletor antes da leitura terminar, a escolha dele vale.
- **Por quê**: guarda uma preferência, não um dado pessoal; por isso não é apagada no SAIR.

## R12 - Sessão revogada (FR-019)

- **Decisão**: `onAuthStateChanged` do Firebase Auth; usuário nulo com a casca aberta chama
  `sair()` (apaga a cópia offline) e limpa o aluno lembrado.
- **Limite**: o SDK só percebe a revogação ao renovar o token (até 1 hora) ou numa leitura do
  Firestore que falhe por isso; não é instantâneo.

## R13 - Ordenar as disciplinas (FR-020)

- **Decisão**: `@react-native-menu/menu` 2.4.0 (MIT): menu de contexto do iOS e menu popup do
  Android, com a opção atual marcada e `themeVariant="dark"`. Funciona com SPM (traz
  `Package.swift`) e com a Nova Arquitetura.
- **Alternativas**: folha de ações do iOS e alerta com lista no Android, sem dependência; recusada
  pelo responsável por ficar menos natural no Android.
- **Ícone**: três traços decrescentes, o mesmo desenho do ícone de filtro dos dois sistemas,
  gerado em PNG 14/28/42 (`filter.png`) e pintado com `tintColor` em `primary`, como as setas.
- **Estado**: na casca, por `rm-ano-trimestre`, só em memória. As chaves de disciplina aberta
  continuam pelo índice dos dados, então reordenar não fecha nem troca as abertas.
- **Barra**: o responsável escolheu uma barra sobre as disciplinas, com VER TODAS e ordenar, em vez
  de ícones dentro do cartão. O cartão volta a ter só a seta, como no Figma.

## R14 - Atalho no dia sem aulas (FR-021)

- **Decisão**: texto de ação na variante `actionAccent`, 16 abaixo da mensagem do Figma. O próximo
  dia vem de `proximoDiaComAulas` (o primeiro dia depois do atual que tem aulas).
- **Figma**: acréscimo à tela, aprovado pelo responsável na lista de propostas de 2026-12-20.

## R15 - Fonte grande (FR-022)

- **Decisão**: `height` vira `minHeight` nos blocos de altura fixa; as listas dos seletores ficam
  em `top: '100%'` do seletor, que pode crescer. Rodapé e ações do cabeçalho mantêm a altura do
  Figma com `maxFontSizeMultiplier` 1,3.
- **Limite**: nos maiores tamanhos de acessibilidade, uma palavra mais larga que a linha (como
  "INTERPRETAÇÃO") passa um pouco da margem; não dá para quebrar no meio da palavra.

## R16 - Área de toque nas listas (proposta não implementada)

- **Constatação**: as linhas de disciplina (37) e de dia (36) são coladas umas às outras. Aumentar
  só a área de toque (`hitSlop`) faria uma linha invadir a vizinha. Chegar a 44 exige linhas mais
  altas, o que muda o espaçamento do Figma.
- **Decisão do responsável (2026-12-20)**: não aumentar as linhas; o espaçamento do Figma fica.

## R17 - Abas do login e recuperação de senha (2026-12-20)

- **Decisão**: o seletor "CPF | E-MAIL" virou duas abas sublinhadas com traço turquesa animado
  (`LoginTypeTabs`, Reanimated `withTiming` 250 ms). O campo troca com `FadeInLeft` /
  `FadeInRight`.
- **Motivo**: o responsável achou o texto com barra pouco claro; abas sublinhadas seguem o padrão
  que ele viu no app da FIAP e conversam com os campos sublinhados do Figma.
- **Alternativas rejeitadas**: campo único "CPF OU E-MAIL" com detecção automática; link "ENTRAR
  COM E-MAIL" abaixo dos campos.
- **Recuperação de senha**: não implementada. O documento do teste pede "Sem recuperação de senha
  nem cadastro" e a 001 (FR-011) proíbe o link; decisão do responsável: não contrariar o PDF.

## R18 - Animações aprovadas na rodada 1 (2026-12-20)

- **Decisão**: das propostas de animação, o responsável aprovou disciplinas em cascata (FR-026),
  fade na troca de aluno (FR-027) e três pontos no botão durante o login (FR-028). Recusou o
  salto do ícone da aba, a linha do campo crescendo do centro e o aviso "Atualizado".
- **Como**: Reanimated na thread de interface, sempre com `ReduceMotion.System`. A cascata usa
  `FadeInDown` com atraso pela posição; como só roda na montagem, reordenar não a repete. A troca
  de aluno remonta o conteúdo com `key` no RM e `FadeIn`; o estado de dia e boletim já volta ao
  início na troca (003 R4, 004 R4).
- **Pendente**: o esqueleto com brilho ao carregar também foi aprovado, mas não há hoje uma
  espera visível para ele: os dados chegam junto com o login e, ao reabrir, a splash cobre a
  leitura. Aguarda decisão do responsável sobre onde mostrá-lo.

## R19 - Animações aprovadas na rodada 2 (2026-12-20)

- **Decisão**: aprovadas a troca de ano com fade (FR-029) e a disciplina que abre com as linhas de
  baixo deslizando (FR-030). Recusadas: trimestres em cascata, troca de aba deslizando, troca de
  perfil subindo de baixo, ilustração flutuando, destaque no aluno escolhido e seta no atalho.
- **Como**: `FadeIn` com `key` no ano para os trimestres; `LinearTransition` (200 ms) em cada
  linha de disciplina, junto com o `FadeIn` / `FadeOut` que já existia no detalhe.

## R20 - Fechar o trimestre e menu do Android (2026-12-20)

- **Fechar o trimestre (FR-031)**: o `exiting` do Reanimated tira a lista do layout na hora, e os
  trimestres de baixo pulavam. Agora a lista fica montada, a altura medida vai a 0 com fade em
  250 ms e só então sai. O cartão perdeu a transição de layout (`LinearTransition`), que brigava
  com a altura animada e escondia os trimestres de baixo durante a animação. O estilo animado
  sempre devolve `height` e `overflow`, porque o Reanimated não desfaz uma chave que some do
  estilo (a altura 0 ficava presa ao reabrir).
- **Menu do Android (FR-032)**: o app usava `Theme.AppCompat.DayNight`, e o `PopupMenu` nativo
  saía branco. Agora `Theme.AppCompat.NoActionBar` (escuro), `colorAccent` turquesa e
  `android:popupMenuStyle` com fundo `#262626` e cantos de 8; o texto branco vem de
  `titleColor` em cada ação. Os alertas nativos (ex.: "Sair da conta?") também ficam escuros.
