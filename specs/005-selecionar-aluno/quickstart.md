# Validação: Seleção do aluno

Pré-requisitos: Metro rodando e app instalado no iPhone 17 (ver README). Gustavo: CPF
96929456004, senha 123456. Adelaide: CPF 50879567007, senha 987654.

| # | Ação | Esperado |
|---|---|---|
| 1 | Sair, entrar como Gustavo | tela de seleção, sem "FECHAR", sem cabeçalho e rodapé, nenhum cartão destacado |
| 2 | Tocar em JOANA DA SILVA | agenda com "JOANA" e "2EM - RM 12568 - Matutino" |
| 3 | Tocar em "TROCAR PERFIL" | seleção com "FECHAR" e Joana destacada |
| 4 | Tocar em "FECHAR" | volta à mesma aba com Joana; dia e boletim como estavam |
| 5 | "TROCAR PERFIL" e tocar em RAFAEL | cabeçalho "RAFAEL"; agenda no primeiro dia, boletim no ano mais recente |
| 6 | Fechar e reabrir o app | entra direto com Rafael (lembrado) |
| 7 | Sair, entrar como Adelaide | agenda de Bianca, sem seleção |
| 8 | Android: entrar como Gustavo (sem lembrado) e usar o voltar | login; reabrir pede login |
| 9 | Android: "TROCAR PERFIL" e voltar | igual a "FECHAR" |
| 10 | Ativar "Reduzir movimento" e abrir a seleção | sem animação |
| 11 | Comparar com `docs/figma/mudanca-aluno.png` | posições, tamanhos, cores e textos batem |
