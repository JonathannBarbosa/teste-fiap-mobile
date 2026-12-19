# Contrato de UI: boletim

## Estrutura

```text
ScrollView da casca
├── Header (002)
└── BoletimScreen
    ├── PageTitle            "BOLETIM"
    ├── YearSelector         "<turma> - <ano>" + seta
    │   └── YearList         (aberta) anos do aluno
    └── TrimesterCard × 3    "<n>º TRIMESTRE" + seta
        └── SubjectRow × N   "<NOME>" + seta
            └── Nota / Faltas (aberta)
TabBar (fixo)
```

## Props

```ts
function BoletimScreen(props: {
  aluno: AlunoPublico | null;
  estado: { ano: string; abertos: string[] } | null; // efetivo, calculado pela casca
  onChangeAno: (ano: string) => void;
  onToggle: (chave: string) => void;
}): JSX.Element;
```

## Interações

| Ação | Resultado |
|---|---|
| Tocar o seletor de ano | abre/fecha a lista; seta gira (FR-008) |
| Escolher um ano | fecha a lista; mostra os trimestres do ano, todos fechados (FR-008) |
| Tocar um trimestre | abre/fecha; vários podem ficar abertos (FR-004) |
| Tocar uma disciplina | abre/fecha nota e faltas (FR-005) |
| Ir a AGENDA e voltar | mesmo ano e mesmos abertos (FR-013) |
| Trocar de aluno | ano mais recente, tudo fechado (FR-009) |

## testIDs

`boletim-year-selector`, `boletim-year-list`, `boletim-year-<ano>`, `boletim-trimester-<n>`,
`boletim-subject-<n>-<i>`, `boletim-grade-<n>-<i>`, `boletim-absences-<n>-<i>`,
`shell-scroll`.

## Acessibilidade

- Seletor, trimestres e disciplinas: `accessibilityRole="button"` e
  `accessibilityState={{ expanded }}`.
- Itens da lista de anos: `accessibilityRole="button"`, `accessibilityState={{ selected }}`.
