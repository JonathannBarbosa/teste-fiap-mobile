# Contrato de UI: tela de login

Referência: Figma, página "Login" (frames 2:6, 3:1216, 3:1246, 3:1232, 3:1262).

| Estado (Figma) | CPF | Senha | Botão | Mensagem |
|---|---|---|---|---|
| Inicial (2:6) | vazio, linha `lineInactive` | vazio, linha `lineInactive` | texto `textDisabled`, sem ação | oculta |
| CPF com máscara (3:1216) | `969.294.560-04`, linha branca | vazio | desabilitado | oculta |
| Senha preenchida, botão ativado (3:1246) | preenchido | asteriscos, linha branca | texto `textOnPrimary`, com ação | oculta |
| Carregando (3:1232) | preenchido | preenchido | sem texto, sem ação (visual final pendente, R2) | oculta |
| Feedback de erro (3:1262) | preenchido | preenchido | habilitado | "Usuário ou senha inválida." / "Pode tentar novamente?" em `primary` |

Textos exatos: "CPF", "SENHA", "FAZER LOGIN", "Usuário ou senha inválida. Pode tentar novamente?"
(quebra de linha após "inválida." como no Figma).

Interações:
- Teclado aberto: botão logo acima do teclado (FR-015).
- CPF: teclado numérico; ao completar 11 dígitos o foco vai para a senha (P3).
- Senha: cada caractere exibido como `*`, centralizado, Montserrat Regular 32 (P4, R9b).
- Senha: "entrar" no teclado = tocar no botão (FR-015).
- Sem links de recuperação ou cadastro (FR-011).

Acessibilidade: campos com `accessibilityLabel` "CPF" e "Senha"; botão com
`accessibilityRole="button"` e `accessibilityState={{ disabled, busy }}`; mensagem de erro com
`accessibilityLiveRegion="polite"` (Android) e anúncio no iOS.

testIDs para testes: `login-cpf`, `login-senha`, `login-submit`, `login-error`.
