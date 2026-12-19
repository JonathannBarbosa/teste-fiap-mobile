# Contrato: estado do aluno selecionado

```ts
// src/features/student/SelectedStudentContext.tsx
function SelectedStudentProvider(props: {
  responsavel: ResponsavelPublico;
  children: React.ReactNode;
}): JSX.Element;

function useSelectedStudent(): {
  state: SelectedStudentState;
  select: (aluno: AlunoPublico) => Promise<void>; // persiste e despacha SELECTED
};

function selecaoInicial(alunos: AlunoPublico[]): AlunoPublico | null;
// 1 aluno: ele (FR-008). Mais de um: o primeiro (FR-009, provisório até a 005).
// Lista vazia: null; o estado fica `ready` com `aluno: null` e o cabeçalho omite a linha do aluno.

// src/features/student/selectedStudentStorage.ts
function saveSelectedStudent(responsavelId: number, rm: number): Promise<void>;
function restoreSelectedStudent(responsavel: ResponsavelPublico): Promise<AlunoPublico | null>;
function clearSelectedStudent(): Promise<void>;
```

Garantias:

- Nada além de `responsavelId` e `rm` é gravado.
- `restoreSelectedStudent` nunca lança: valor inválido é apagado e devolve `null`.
- `AuthContext.signOut` chama `clearSession` e `clearSelectedStudent` antes de `SIGNED_OUT`.
