/**
 * FIAP School Mobile.
 *
 * @format
 */

import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, StatusBar } from 'react-native';
import BootSplash from 'react-native-bootsplash';
import { ThemeProvider } from '@shopify/restyle';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Box from './src/components/Box';
import ErrorBoundary from './src/components/ErrorBoundary';
import { dadosDisponiveis } from './src/features/auth/data/responsaveis';
import DataErrorScreen from './src/features/auth/screens/DataErrorScreen';
import LoginScreen from './src/features/auth/screens/LoginScreen';
import { AuthProvider, useAuth } from './src/features/auth/state/AuthContext';
import AuthenticatedShell from './src/features/shell/AuthenticatedShell';
import { SelectedStudentProvider } from './src/features/student/SelectedStudentContext';
import theme from './src/theme/theme';

// Tempo mínimo da splash desde a abertura (specs/006-splash-screen FR-003). Foi 1500 só durante a
// validação visual; 0 = some assim que a sessão é lida.
export const SPLASH_MIN_MS = 0;
const abertura = Date.now();

function Root() {
  const { state, retryRestore } = useAuth();
  const restoring = state.status === 'restoring';
  // A splash some na primeira saída de restoring, com fade nativo; sem fade com
  // "Reduzir movimento" (specs/006-splash-screen/research.md R4).
  const splashEscondida = useRef(false);
  useEffect(() => {
    if (restoring || splashEscondida.current) {
      return;
    }
    splashEscondida.current = true;
    const restante = Math.max(0, SPLASH_MIN_MS - (Date.now() - abertura));
    const timer = setTimeout(() => {
      AccessibilityInfo.isReduceMotionEnabled()
        .catch(() => false)
        .then(reduzir => BootSplash.hide({ fade: !reduzir }))
        .catch(() => {});
    }, restante);
    return () => clearTimeout(timer);
  }, [restoring]);

  if (restoring) {
    return <Box flex={1} backgroundColor="background" />;
  }
  if (!dadosDisponiveis()) {
    return <DataErrorScreen />;
  }
  if (state.status === 'restoreError') {
    // Firebase sem rede ao reabrir com sessão (009 FR-007).
    return <DataErrorScreen onRetry={retryRestore} />;
  }
  if (state.status === 'signedOut') {
    return <LoginScreen />;
  }
  return (
    <SelectedStudentProvider
      key={state.responsavel.id}
      responsavel={state.responsavel}
    >
      <AuthenticatedShell responsavel={state.responsavel} />
    </SelectedStudentProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <StatusBar barStyle="light-content" />
        <ErrorBoundary>
          <AuthProvider>
            <Root />
          </AuthProvider>
        </ErrorBoundary>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
