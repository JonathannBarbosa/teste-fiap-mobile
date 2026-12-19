import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Box from '../../components/Box';
import { useAuth } from '../auth/state/AuthContext';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import AgendaScreen from '../agenda/AgendaScreen';
import { diaEfetivo } from '../agenda/dates';
import type { DiaEscolhido } from '../agenda/dates';
import { useSelectedStudent } from '../student/SelectedStudentContext';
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
  // Dia escolhido na agenda: fica aqui para continuar ao trocar de aba e volta ao inicial ao
  // trocar de aluno; não persiste (specs/003-agenda/research.md R4, FR-008, FR-012).
  const [escolhido, setEscolhido] = useState<DiaEscolhido>(null);
  const { state } = useSelectedStudent();
  const aluno = state.status === 'ready' ? state.aluno : null;
  const dia = diaEfetivo(escolhido, aluno);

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
      {aba === 'agenda' ? (
        <AgendaScreen
          aluno={aluno}
          dia={dia}
          onChangeDia={novo => {
            if (aluno) {
              setEscolhido({ rm: aluno.rm, dia: novo });
            }
          }}
        />
      ) : (
        <TabTitleScreen title="BOLETIM" />
      )}
      <TabBar aba={aba} onChange={setAba} />
    </Box>
  );
}
