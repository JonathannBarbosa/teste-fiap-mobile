# Especificação da Funcionalidade: Últimos dados sem internet

**Branch**: `feat/sdd-specs`

**Criada em**: 2026-12-20

**Status**: Aprovada (2026-12-20)

**Entrada**: proposta "Ver os últimos dados sem internet" do artefato de melhorias
(https://claude.ai/artifact/VamepBkT7Mf9WRxCAxxFKa), aprovada pelo responsável do projeto em
2026-12-20. Só no modo Firebase.

## Clarifications

### Session 2026-12-20

- Q: Avisar que os dados são antigos? → A: não; a tela mostra a última cópia sem aviso.
- Q: Guardar a cópia sem criptografia? → A: não; a cópia fica criptografada (Keychain no iOS,
  Keystore no Android).

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Abrir sem internet (Prioridade: P1)

1. **Dado** o modo Firebase, sessão salva e uma leitura anterior com sucesso, **Quando** abro o app
   sem internet, **Então** vejo as últimas aulas e notas, sem tela de erro (FR-001, FR-002).
2. **Dado** sessão salva e nenhuma cópia, **Quando** abro sem internet, **Então** vejo "TENTAR
   NOVAMENTE" (009 FR-007) (FR-003).
3. **Dado** que toquei em SAIR, **Quando** abro o app de novo, **Então** nenhuma cópia existe
   (FR-004).

## Requisitos *(obrigatório)*

- **FR-001**: Cada leitura com sucesso do documento do responsável (login, reabertura, puxar para
  atualizar) DEVE guardar uma cópia criptografada, ligada ao uid da conta.
- **FR-002**: Na reabertura, se a leitura do Firestore falhar, o app DEVE usar a cópia da mesma conta,
  validada no mesmo formato do Firestore.
- **FR-003**: Sem cópia válida da mesma conta, o comportamento da 009 FR-007 continua.
- **FR-004**: SAIR, ou reabrir sem sessão do Firebase, DEVE apagar a cópia.
- **FR-005**: O login continua exigindo internet; o puxar para atualizar sem internet segue a 009
  FR-005.
- **FR-006**: Falha ao guardar ou ler a cópia nunca impede o uso do app.

## Critérios de Sucesso *(obrigatório)*

- **SC-001**: Sem internet, quem já abriu o app uma vez vê aulas e notas.
- **SC-002**: Nenhum dado de aluno fica fora do armazenamento criptografado do sistema.
