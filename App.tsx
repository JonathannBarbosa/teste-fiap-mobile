/**
 * FIAP School Mobile.
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { ThemeProvider } from '@shopify/restyle';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Box from './src/components/Box';
import LoginScreen from './src/features/auth/screens/LoginScreen';
import { AuthProvider, useAuth } from './src/features/auth/state/AuthContext';
import AuthenticatedShell from './src/features/shell/AuthenticatedShell';
import { SelectedStudentProvider } from './src/features/student/SelectedStudentContext';
import theme from './src/theme/theme';

function Root() {
  const { state } = useAuth();
  if (state.status === 'restoring') {
    return <Box flex={1} backgroundColor="background" />;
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
        <AuthProvider>
          <Root />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
