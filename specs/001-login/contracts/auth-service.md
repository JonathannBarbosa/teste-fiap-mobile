# Contrato: serviço de autenticação e sessão

Interface interna entre a UI e a camada de dados. Tipos em TypeScript estrito.

```ts
type ResponsavelPublico = {
  id: number;
  primeiroNome: string;
  sobrenome: string;
  quantidadeAlunos: number;
};

type AuthResult =
  | { ok: true; responsavel: ResponsavelPublico }
  | { ok: false; reason: 'invalid_credentials' };

// FR-001, FR-005, FR-014. Resolve após ~1000 ms. Nunca rejeita por credencial errada.
// CPF com DV inválido ou inexistente, ou senha errada: mesmo resultado (FR-006).
authenticate(cpfDigits: string, senha: string): Promise<AuthResult>;

// FR-009. Retorna null e apaga a sessão se ela não existir, estiver malformada
// ou apontar para um responsável que não existe mais.
restoreSession(): Promise<ResponsavelPublico | null>;

saveSession(responsavelId: number): Promise<void>; // só o id (FR-010)
clearSession(): Promise<void>;                     // usado pelo "SAIR" provisório (R6)
```

Utilitários de CPF (puros, testáveis):

```ts
onlyDigits(input: string): string;          // descarta não dígitos, corta em 11 (FR-002)
formatCpf(digits: string): string;          // máscara progressiva XXX.XXX.XXX-XX (FR-002)
isValidCpf(digits: string): boolean;        // 11 dígitos + DV (FR-014)
```

Garantias: nenhuma função registra CPF ou senha em log (constitution VI).
