# Contrato: fonte de dados

```ts
type Modo = 'firebase' | 'json';          // firebase quando FIREBASE_PROJECT_ID existe (R8)
entrar(identificador: string, senha: string): Promise<AuthResult>  // e-mail (firebase) ou CPF (json)
restaurar(): Promise<ResponsavelPublico | null>
sair(): Promise<void>
```

`AuthResult` igual ao da 001, com o motivo novo `'network'` (FR-008).
