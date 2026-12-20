import { Alert } from 'react-native';

/**
 * SAIR e voltar da seleção pedem confirmação antes do logout (009 FR-001, FR-002). No Android,
 * voltar ou tocar fora do alerta equivale a "Cancelar".
 */
export function confirmarSaida(onSair: () => void): void {
  Alert.alert(
    'Sair da conta?',
    undefined,
    [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: onSair },
    ],
    { cancelable: true },
  );
}
