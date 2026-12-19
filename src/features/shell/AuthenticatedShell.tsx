import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import type { Theme } from '../../theme/theme';
import { useAuth } from '../auth/state/AuthContext';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import AgendaScreen from '../agenda/AgendaScreen';
import { diaEfetivo } from '../agenda/dates';
import type { DiaEscolhido } from '../agenda/dates';
import BoletimScreen from '../boletim/BoletimScreen';
import { boletimEfetivo } from '../boletim/format';
import type { EstadoBoletim } from '../boletim/format';
import { useSelectedStudent } from '../student/SelectedStudentContext';
import Header from './Header';
import TabBar from './TabBar';
import type { Aba } from './TabBar';

/**
 * Casca das telas autenticadas: cabeçalho e conteúdo da aba rolam juntos; o rodapé fica fixo
 * (specs/002-cabecalho-rodape/research.md R11, specs/004-boletim/research.md R5).
 */
export default function AuthenticatedShell({
  responsavel,
}: {
  responsavel: ResponsavelPublico;
}) {
  const insets = useSafeAreaInsets();
  const { spacing } = useTheme<Theme>();
  const { signOut } = useAuth();
  // Navegação por estado: duas abas sem pilha (specs/002-cabecalho-rodape/research.md R3, R11).
  const [aba, setAba] = useState<Aba>('agenda');
  // Dia da agenda e estado do boletim ficam aqui para continuar ao trocar de aba e voltam ao
  // inicial ao trocar de aluno; não persistem (003 research R4, 004 research R4).
  const [escolhido, setEscolhido] = useState<DiaEscolhido>(null);
  const [estadoBoletim, setEstadoBoletim] = useState<EstadoBoletim>(null);
  const { state } = useSelectedStudent();
  const aluno = state.status === 'ready' ? state.aluno : null;
  const dia = diaEfetivo(escolhido, aluno);
  const boletim = boletimEfetivo(estadoBoletim, aluno);

  return (
    <Box
      flex={1}
      backgroundColor="background"
      style={{ paddingTop: insets.top }}
    >
      <ScrollView
        key={aba}
        testID="shell-scroll"
        style={styles.fill}
        contentContainerStyle={[
          styles.grow,
          { paddingBottom: spacing.contentBottom },
        ]}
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
          <BoletimScreen
            aluno={aluno}
            estado={boletim}
            onChangeAno={ano => {
              if (aluno) {
                // Trocar de ano fecha tudo (004 research R4).
                setEstadoBoletim({ rm: aluno.rm, ano, abertos: [] });
              }
            }}
            onToggle={chave => {
              if (aluno && boletim) {
                const abertos = boletim.abertos.includes(chave)
                  ? boletim.abertos.filter(c => c !== chave)
                  : [...boletim.abertos, chave];
                setEstadoBoletim({ rm: aluno.rm, ano: boletim.ano, abertos });
              }
            }}
          />
        )}
      </ScrollView>
      <TabBar aba={aba} onChange={setAba} />
    </Box>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flexGrow: 1 },
});
