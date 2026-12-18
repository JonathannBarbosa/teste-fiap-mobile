# Plano de construção (SDD)

Fontes de verdade, nesta ordem: `requisitos.md` (PDF), Figma (cópia `3L8mikUcF8hTq2Q1Eb36Gi`, imagens em `figma/`), `responsaveis.json`.
Regra: nada é construído sem estar numa spec; nada entra numa spec sem vir de uma das fontes acima ou de uma decisão registrada aqui.

## Stack

| Item | Escolha | Origem |
|---|---|---|
| Base | React Native CLI | PDF (obrigatório) |
| Linguagem | TypeScript strict | PDF (obrigatório) |
| Estilo | @shopify/restyle | PDF (obrigatório) |
| Pacotes | yarn | PDF |
| Navegação | @react-navigation/native, native-stack, bottom-tabs | Decisão: rodapé com abas + tela fora do rodapé |
| Animação | react-native-reanimated | PDF exige animação em todas as telas sem perder performance |
| Vetores | react-native-svg | Logo, ícones e ilustração do Figma |
| Sessão | @react-native-async-storage/async-storage | PDF: manter login ao reabrir |
| Testes | Jest + @testing-library/react-native | Extra sugerido no PDF |
| Máscara CPF, datas, notas | Utilitários próprios | PDF: usar só dependências necessárias |
| Estado | Context + useReducer | Sem lib extra |

## Decisões registradas

| # | Decisão | Motivo |
|---|---|---|
| D1 | Agenda abre no primeiro dia do JSON (16/03/2025) | Figma abre em "16 de março, domingo"; dados são de 2025 |
| D2 | Boletim mostra os 3 trimestres; nota/falta nula vira "-" | Figma mostra 2º e 3º com "-" |
| D3 | Boletim abre no ano mais recente (2025) | PDF: "exibir o boletim de 2025" |
| D4 | Extras do PDF: só testes unitários por agora | Pedido de não inventar; testes medem qualidade |
| D5 | Dados lidos por um serviço assíncrono sobre o JSON | Tela não conhece a origem; troca futura por API sem refatorar |

## Estrutura do repositório

```
CLAUDE.md                 regras da IA no projeto
specs/
  00-requisitos.md        transcrição do PDF
  01-design.md            tokens e componentes do Figma
  02-arquitetura.md       camadas, navegação, contrato do JSON
  features/
    login.md
    cabecalho-rodape.md
    agenda.md
    boletim.md
    selecionar-aluno.md
  tasks.md                tarefas em ordem, cada uma ligada a uma spec
src/
  theme/  data/  services/  store/  navigation/  components/  features/  utils/
__tests__/
```

Formato de cada spec de feature: Contexto, Requisitos (com origem), Estados do Figma (node ids), Critérios de aceite (Dado/Quando/Então), Animações, Testes, Fora de escopo.

## Fases

### Fase 0 - Ambiente
- Xcode: apontar `xcode-select` para `/Applications/Xcode.app`, aceitar licença.
- Instalar: yarn, watchman, JDK Zulu 17. iOS usa Swift Package Manager (padrão do RN 0.89), sem CocoaPods.
- Android: instalar Android Studio, SDK e um emulador; definir `ANDROID_HOME`.
- Saída: `yarn ios` e `yarn android` rodam o template.

### Fase 1 - Specs (antes de código)
1. `specs/01-design.md`: extrair do Figma cores, fontes, tamanhos, espaçamentos, raios e estados de cada componente.
2. `specs/02-arquitetura.md`: camadas, árvore de navegação, tipos do JSON, fluxo de sessão.
3. Specs das 5 features com critérios de aceite.
4. `specs/tasks.md` e `CLAUDE.md`.
- Saída: revisão do Jonathan antes da Fase 2.

### Fase 2 - Fundação
- Projeto RN CLI + TypeScript strict, ESLint, Prettier, alias de imports.
- Fontes e assets do Figma (logo, ícones, ilustração) como SVG.
- Tema Restyle a partir de `01-design.md`.
- Navegação: RootStack (Login | Tabs | SelecionarAluno modal) com guarda de sessão.
- Tipos do JSON, serviço de dados, SessionContext com persistência.
- Testes: serviço de autenticação, persistência da sessão.

### Fase 3 - Login
Estados do Figma: inicial, CPF com máscara, botão ativo, carregando, erro.
Testes: máscara de CPF, credenciais válidas e inválidas, sessão restaurada abre Agenda.

### Fase 4 - Cabeçalho e rodapé
Variantes: com e sem "TROCAR PERFIL"; "SAIR" sempre. Rodapé Agenda/Boletim com aba ativa.
Testes: botão de troca só com mais de um aluno; logout limpa sessão.

### Fase 5 - Agenda
Estados: dropdown fechado, aberto, lista de aulas, sem aulas.
Testes: parse de "07:15 - 08:00", formato "17 de março, segunda-feira", dia vazio.

### Fase 6 - Boletim
Estados: ano fechado/aberto, trimestre aberto, disciplina com nota e faltas.
Testes: nota "9,5"/"8,0", nulo vira "-", troca de ano.

### Fase 7 - Selecionar aluno
Lista com nome completo, RM, turma; selecionado com borda; FECHAR; volta à tela anterior; fora do rodapé; não aparece com um aluno só.
Testes: seleção atualiza cabeçalho; retorno à tela de origem.

### Fase 8 - Animações e revisão
- Login: entrada em sequência, botão ativando, erro com fade.
- Agenda: dropdown com altura e seta animadas, aulas em sequência, vazio com fade.
- Boletim: accordions de trimestre e disciplina, dropdown de ano.
- Seleção: modal subindo, cards em sequência.
- Rodapé: transição da aba ativa.
- Comparar cada tela com o Figma lado a lado; rodar em iOS e Android.

### Fase 9 - Entrega
- README: requisitos, instalação, como rodar iOS/Android, dependências e porquê, decisões, uso de IA/SDD, credenciais de teste do JSON.
- Repositório público no GitHub; e-mail para liderancadev@fiap.com.br (enviado pelo Jonathan).

## Git
- `main` protegida; trabalho em branches `feat/<fase>`; merge após revisão.
- Commits convencionais citando a spec (ex.: `feat(login): máscara de CPF [specs/features/login.md]`).

## Cronograma até segunda 21/12
| Dia | Fases |
|---|---|
| Qui 17 | 0, 1 |
| Sex 18 | 2, 3 |
| Sáb 19 | 4, 5 |
| Dom 20 | 6, 7, 8 |
| Seg 21 | 8 (revisão), 9 |
