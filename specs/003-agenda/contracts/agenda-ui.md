# Contrato de UI: agenda

## Estrutura

```text
AgendaScreen (conteúdo da aba AGENDA)
├── PageTitle            "AGENDA"
├── DaySelector          "<dia> de <mês>, <dia da semana>"  + seta
│   └── DayList          (aberta) 7 dias
└── LessonList | EmptyDay
```

## Props

```ts
function AgendaScreen(props: {
  aluno: AlunoPublico | null;
  dia: string | null;              // dia efetivo calculado pela casca
  onChangeDia: (dia: string) => void;
}): JSX.Element;
```

## Estados

| Situação | Mostra |
|---|---|
| Dia com aulas | lista de aulas (horário + disciplina) |
| Dia sem aulas | ilustração + "Sem aulas neste dia" |
| Lista aberta | painel com os 7 dias sobre o conteúdo; seta para cima |
| Sem aluno / agenda vazia | só o título |

## Interações

| Ação | Resultado |
|---|---|
| Tocar o seletor fechado | abre a lista; seta gira (FR-005) |
| Tocar um dia | fecha a lista; mostra as aulas do dia (FR-006) |
| Tocar o seletor aberto | fecha sem trocar o dia (FR-006) |
| Trocar de aluno | volta ao dia inicial (FR-008) |
| Ir a BOLETIM e voltar | mesmo dia (FR-012) |

## testIDs

`agenda-day-selector`, `agenda-day-list`, `agenda-day-<AAAA-MM-DD>`, `agenda-lessons`,
`agenda-lesson-<índice>`, `agenda-empty`.

## Acessibilidade

- Seletor: `accessibilityRole="button"`, `accessibilityState={{ expanded }}`, rótulo
  "Dia: <dia formatado>".
- Itens da lista: `accessibilityRole="button"`, `accessibilityState={{ selected }}`.
- Ilustração decorativa: `accessible={false}`; o texto "Sem aulas neste dia" é lido.
