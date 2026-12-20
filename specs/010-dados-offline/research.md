# Pesquisa: Últimos dados sem internet

## R1. Onde guardar

- **Decisão**: `react-native-keychain` 11.0.0 (MIT; tem `Package.swift`, liga pelo SPM do RN 0.89).
  iOS: Keychain com `ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY` (não vai para backup nem para outro
  aparelho). Android: `STORAGE_TYPE.AES_GCM_NO_AUTH`, chave AES no Android Keystore, sem biometria.
- **Alternativas recusadas**: AsyncStorage puro (texto aberto, recusado pelo responsável);
  `react-native-encrypted-storage` (sem manutenção); persistência do Firestore (o SDK web não grava em
  disco no React Native).
- **Formato**: item genérico com serviço `fiap-school.responsavel`, `username` = uid e `password` =
  JSON do documento. A leitura passa por `carregarRemoto`, a mesma validação do Firestore.

## R2. Fluxo

- `lerResponsavel` grava a cópia após validar; `restaurar` usa a cópia se o `getDoc` falhar; sem
  usuário, apaga a cópia (o Keychain do iOS sobrevive à desinstalação, a sessão do Firebase não).
- `sair` apaga a cópia antes do `signOut`.
- Erros do Keychain são engolidos (FR-006).
