# Contrato de UI: casca autenticada

## Estrutura

```text
AuthenticatedShell
├── Header
│   ├── HeaderActions   logo | [TROCAR PERFIL] SAIR
│   ├── "Olá, <PRIMEIRO NOME>"
│   ├── <PRIMEIRO NOME DO ALUNO>
│   └── "<turma> - RM <rm> - <período>"
├── TabTitleScreen      "AGENDA" | "BOLETIM"
└── TabBar              AGENDA | BOLETIM
```

## Estados

| Situação | Ações | Linha do aluno | Aba ativa |
|---|---|---|---|
| 1 aluno (Adelaide) | logo, SAIR | Bianca, "1EF - RM 13752 - Tarde" | AGENDA ao entrar |
| 2 alunos (Gustavo) | logo, TROCAR PERFIL, SAIR | Rafael, "7EF - RM 12567 - Matutino" | AGENDA ao entrar |
| Aluno carregando | logo e ações | vazia | AGENDA |
| Sem alunos | logo e ações conforme a contagem | omitida | AGENDA |

Textos sempre em maiúsculas onde o Figma mostra maiúsculas: nome do responsável, nome do aluno,
rótulos das abas, títulos, "TROCAR PERFIL" e "SAIR".

## Interações

| Ação | Resultado |
|---|---|
| Tocar AGENDA / BOLETIM | troca o conteúdo; aba tocada fica turquesa (FR-005, FR-006, FR-010) |
| Tocar a aba já ativa | nada muda |
| Tocar TROCAR PERFIL | provisório: nenhuma ação (FR-009) |
| Tocar SAIR | apaga sessão e aluno lembrado; mostra o login (FR-004, FR-012) |

## testIDs

`shell-header`, `header-greeting`, `header-student-name`, `header-student-info`,
`header-switch-profile`, `header-sign-out`, `tab-agenda`, `tab-boletim`, `page-title`.

## Acessibilidade

- Abas: `accessibilityRole="tab"`, `accessibilityState={{ selected }}`, rótulo "Agenda" /
  "Boletim".
- Ações: `accessibilityRole="button"`; área de toque de 44 × 44 com `hitSlop`.
