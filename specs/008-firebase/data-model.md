# Modelo de Dados: Firebase

- **Conta (Firebase Auth)**: e-mail, senha, `uid`.
- **Documento `responsaveis/{uid}`**: `id`, `primeiroNome`, `sobrenome`, `alunos[]` (formato do
  JSON, sem `cpf` e `senha`).
- **E-mails do seed** (spec, premissas): Gustavo `gustavo@example.com`, Adelaide
  `adelaide@example.com`.
- **Sessão**: guardada pelo Firebase Auth no AsyncStorage; o aluno lembrado da 002 continua
  igual (chave por `id` do responsável).
