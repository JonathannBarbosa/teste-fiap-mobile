# Modelo de Dados: Agenda de aulas

## Aula

| Campo | Tipo | Regra |
|---|---|---|
| horario | string | "HH:MM - HH:MM"; exibido como está |
| disciplina | string | não vazio |

## DiaAgenda

| Campo | Tipo | Regra |
|---|---|---|
| dia | string | data ISO `AAAA-MM-DD` válida |
| aulas | Aula[] | pode ser vazia (estado sem aulas) |

## AlunoPublico (alterado)

Ganha `agenda: DiaAgenda[]`, em ordem cronológica como nos dados. Continua sem `boletim`
(feature 004).

## Dia escolhido (estado da casca)

```text
{ rm: number, dia: string } | null
```

- Dia efetivo = `dia` se `rm` for o do aluno selecionado e `dia` existir na agenda; senão o
  primeiro dia da agenda (dia inicial).
- Não persiste; some ao reabrir o app (FR-012).

## Funções puras

```text
formatDia('2025-03-16')        -> '16 de março, domingo'
diaInicial(agenda)             -> agenda[0]?.dia ?? null
aulasDoDia(agenda, dia)        -> Aula[]  (vazio se o dia não existir)
diaEfetivo(estado, aluno)      -> string | null  (dia do estado se o rm bater e o dia existir;
                                  senão diaInicial; aluno null -> null)
```
