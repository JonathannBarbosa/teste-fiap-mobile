# Contrato de UI: StudentSelectScreen

```ts
type Props = {
  modo: 'apos-login' | 'trocar';
  alunos: AlunoPublico[];
  selecionadoRm: number | null;   // null no modo apos-login
  onEscolher: (aluno: AlunoPublico) => void;
  onFechar?: () => void;          // só no modo trocar
};
```

| testID | Elemento | Regra |
|---|---|---|
| `student-select` | raiz | sem cabeçalho nem rodapé (FR-009) |
| `student-select-close` | "FECHAR" + X | só no modo `trocar` (FR-001, FR-012) |
| `student-select-title` | título em 2 linhas | texto exato do Figma |
| `student-card-<rm>` | cartão | `accessibilityRole="button"`, `accessibilityState.selected` no destacado (FR-003) |

- Toque no cartão: `onEscolher(aluno)`; quem chama grava e fecha (FR-004, FR-005, FR-007).
- Voltar do Android: `trocar` = `onFechar`; `apos-login` = `signOut` (FR-013).
- Área de toque de "FECHAR": 44 × 44 (`touchTarget`), sem mudar o visual.
