import React from 'react';
import Box from '../../components/Box';
import PrimaryButton from '../../components/PrimaryButton';
import Text from '../../components/Text';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import { useAuth } from '../auth/state/AuthContext';

/**
 * Tela provisória após o login (docs/adr/0001-destino-provisorio-pos-login.md).
 * Remover quando as features 002/003 entrarem.
 */
export default function AuthenticatedPlaceholderScreen({
  responsavel,
}: {
  responsavel: ResponsavelPublico;
}) {
  const { signOut } = useAuth();
  return (
    <Box flex={1} backgroundColor="background">
      <Box flex={1} justifyContent="center" paddingHorizontal="xl">
        <Text variant="label" testID="placeholder-name">
          {`${responsavel.primeiroNome} ${responsavel.sobrenome}`}
        </Text>
      </Box>
      <PrimaryButton testID="placeholder-signout" label="SAIR" onPress={signOut} />
    </Box>
  );
}
