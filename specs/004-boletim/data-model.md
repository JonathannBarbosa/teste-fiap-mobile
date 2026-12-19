# Modelo de Dados: Boletim

## ResultadoDisciplina

| Campo | Tipo | Regra |
|---|---|---|
| nome | string | não vazio; exibido em maiúsculas |
| nota | number \| null | 0 a 10; `null` → "-" |
| faltas | number \| null | inteiro ≥ 0; `null` → "-" |

## Trimestre

| Campo | Tipo | Regra |
|---|---|---|
| trimestre | number | 1, 2 ou 3 |
| disciplinas | ResultadoDisciplina[] | na ordem dos dados; o número pode variar entre trimestres |

## BoletimAnual

| Campo | Tipo | Regra |
|---|---|---|
| ano | string | 4 dígitos |
| turma | string | não vazio |
| trimestres | Trimestre[] | na ordem dos dados |

## AlunoPublico (alterado)

Ganha `boletim: BoletimAnual[]`. A UI recebe os anos do mais recente ao mais antigo.

## Estado do boletim (casca)

```text
{ rm: number, ano: string, abertos: string[] } | null
```

- Chaves: `"t<n>"` para trimestre aberto; `"t<n>:<i>"` para a disciplina de índice `i`.
- Efetivo: o estado se `rm` for o do aluno e `ano` existir; senão ano mais recente e nada aberto.
- Não persiste (FR-013).

## Funções puras

```text
formatNota(9.5) -> '9,5'; formatNota(8) -> '8,0'; formatNota(null) -> '-'
formatFaltas(0) -> '0'; formatFaltas(null) -> '-'
rotuloTrimestre(1) -> '1º TRIMESTRE'
rotuloAno({ turma: '7EF', ano: '2025' }) -> '7EF - 2025'
anosDoAluno(aluno) -> BoletimAnual[] (mais recente primeiro)
boletimEfetivo(estado, aluno) -> { ano, abertos } | null
```
