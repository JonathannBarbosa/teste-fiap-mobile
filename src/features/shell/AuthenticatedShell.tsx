import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Box from '../../components/Box';
import { useAuth } from '../auth/state/AuthContext';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import Header from './Header';
import TabBar from './TabBar';
import type { Aba } from './TabBar';
import TabTitleScreen from './TabTitleScreen';

/** Casca das telas autenticadas: cabeçalho, conteúdo da aba e rodapé (specs/002-cabecalho-rodape/research.md R11). */
export default function AuthenticatedShell({
  responsavel,
}: {
  responsavel: ResponsavelPublico;
}) {
  const insets = useSafeAreaInsets();
  const { signOut } = useAuth();
  // Navegação por estado: duas abas sem pilha (specs/002-cabecalho-rodape/research.md R3, R11).
  const [aba, setAba] = useState<Aba>('agenda');

  return (
    <Box
      flex={1}
      backgroundColor="background"
      style={{ paddingTop: insets.top }}
    >
      <Header
        responsavel={responsavel}
        onSignOut={() => {
          signOut();
        }}
      />
      <TabTitleScreen aba={aba} />
      <TabBar aba={aba} onChange={setAba} />
    </Box>
  );
}
