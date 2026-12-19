# Validação: Splash screen

Splash nativa exige build novo (iOS e Android); Fast Refresh não basta.

| # | Ação | Esperado |
|---|---|---|
| 1 | Fechar o app e abrir no iPhone 17 | logo "FIAP" centralizado no preto, sem tela branca; fade para o login ou a casca |
| 2 | Mesmo no emulador Android | igual ao passo 1 |
| 3 | Mandar o app para o segundo plano e voltar | sem splash |
| 4 | Ativar "Reduzir movimento" e abrir a frio | splash some sem fade |
| 5 | Cronometrar do toque até a primeira tela, antes e depois | diferença ≤ 500 ms |
| 6 | Comparar com o frame "Capa" do Figma | logo, fundo e posição batem |
