# Especificação da Funcionalidade: Splash screen

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-19

**Status**: Rascunho

**Entrada**: extra do teste ("Extras bem-vindos: splash screen", `docs/requisitos.md`) e frame
"Capa" do Figma: logo "FIAP" no fundo preto, centralizado.

## Clarifications

### Session 2026-12-19

- Q: O que a splash mostra? → A: a "Capa" do Figma: só o logo "FIAP" (sem a tarja "SCHOOL"),
  centralizado, fundo preto.
- Q: Como a splash aparece? → A: splash nativa do iOS e do Android enquanto o app carrega; ao
  ficar pronto, o logo sai com fade para a primeira tela.
- Q: Pode usar biblioteca? → A: sim, `react-native-bootsplash`.
- Q: Quanto tempo a splash fica? → A: temporariamente no mínimo 1,5 s, só para a validação visual
  (pedido de 2026-12-19); validada no iPhone 17 e de volta ao normal: some assim que a sessão é lida.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Ver a capa ao abrir o app (Prioridade: P1)

O responsável abre o app e vê a capa da FIAP até a primeira tela estar pronta.

**Por que esta prioridade**: é a primeira impressão do app e substitui a tela branca padrão.

**Teste Independente**: abrir o app frio no simulador mostra o logo "FIAP" centralizado no fundo
preto, sem tela branca, e depois o login (ou a casca, com sessão).

**Cenários de Aceite**:

1. **Dado** que o app está fechado, **Quando** o abro, **Então** vejo o logo "FIAP" centralizado no
   fundo preto, sem tela branca antes (FR-001, FR-002).
2. **Dado** que a splash está visível, **Quando** a sessão termina de ser lida, **Então** a splash
   sai com fade e vejo o login, sem sessão, ou a casca, com sessão (FR-003, FR-004).
3. **Dado** que "Reduzir movimento" está ativo, **Quando** a splash sai, **Então** ela some sem
   animação (FR-005).

---

### Conformidade visual

1. **Dado** a splash no simulador iOS e no emulador Android, **Quando** comparo com o frame "Capa"
   do Figma, **Então** logo, cor de fundo e posição batem (FR-006).

---

### Casos de Borda

- App reaberto vindo do segundo plano: a splash não aparece de novo (só na abertura a frio).
- Leitura da sessão falha: a splash sai do mesmo jeito e mostra o login (regra da 001).

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: Ao abrir o app a frio, o sistema DEVE mostrar a splash nativa com o logo "FIAP" do
  Figma centralizado no fundo preto, no iOS e no Android.
- **FR-002**: Nenhuma tela branca ou de outra cor DEVE aparecer antes ou depois da splash.
- **FR-003**: A splash DEVE continuar visível até a sessão salva ser lida (feature 001, FR-009) e
  (o mínimo de 1,5 s foi usado só na validação; `SPLASH_MIN_MS` = 0).
- **FR-004**: Ao sair, a splash DEVE dar lugar ao login ou à casca autenticada, conforme a sessão.
- **FR-005**: A saída da splash DEVE ser um fade de no máximo 400 ms, sem animação com "Reduzir
  movimento" ativo.
- **FR-006**: A splash DEVE reproduzir o frame "Capa" do Figma.
  (Atualizado em 2026-12-20 pelo responsável: usa o logo FIAP SCHOOL do login, largura 306, no fundo preto.)
- **FR-007**: O ícone do app DEVE mostrar o logo FIAP SCHOOL no fundo preto: "FIAP" grande em
  turquesa e a tarja rosa "SCHOOL" menor logo abaixo (pedido do responsável em 2026-12-20;
  acréscimo, o Figma não define ícone).

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: Em 100% das aberturas a frio, a primeira imagem vista é a capa, sem tela branca.
- **SC-002**: Do toque no ícone até a primeira tela interativa, o tempo não aumenta mais que
  500 ms em relação a antes da splash.

## Premissas

- O logo vem do Figma em SVG ou PNG 4x (pendência: export do frame "Capa"); o PNG atual do logo
  (250 × 40, com "SCHOOL") não serve.
- Tamanho do logo: o mesmo do "FIAP" no login (182 × 49), até o export da "Capa"
  confirmar.
