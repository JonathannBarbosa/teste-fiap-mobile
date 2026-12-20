import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Alert,
  BackHandler,
  Modal,
  RefreshControl,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import type { Theme } from '../../theme/theme';
import { useAuth } from '../auth/state/AuthContext';
import { modoDados } from '../auth/data/modo';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import AgendaScreen from '../agenda/AgendaScreen';
import { diaEfetivo } from '../agenda/dates';
import type { DiaEscolhido } from '../agenda/dates';
import BoletimScreen from '../boletim/BoletimScreen';
import { boletimEfetivo } from '../boletim/format';
import type { EstadoBoletim, OrdemDisciplinas } from '../boletim/format';
import { useSelectedStudent } from '../student/SelectedStudentContext';
import StudentSelectScreen from '../student/StudentSelectScreen';
import type { AlunoPublico } from '../auth/data/responsaveis';
import { confirmarSaida } from './confirmarSaida';
import { deslocamento, RevelarContext, type Medivel } from './revelar';
import Header from './Header';
import TabBar from './TabBar';
import type { Aba } from './TabBar';

/**
 * Casca das telas autenticadas: cabeçalho e conteúdo da aba rolam juntos; o rodapé fica fixo
 * (specs/002-cabecalho-rodape/research.md R11, specs/004-boletim/research.md R5).
 */
/** Fade do conteúdo ao trocar de aluno (009 FR-027). */
const TROCA_ALUNO_MS = 250;

export default function AuthenticatedShell({
  responsavel,
}: {
  responsavel: ResponsavelPublico;
}) {
  const insets = useSafeAreaInsets();
  const { spacing, colors } = useTheme<Theme>();
  const { signOut, refresh } = useAuth();
  // Navegação por estado: duas abas sem pilha (specs/002-cabecalho-rodape/research.md R3, R11).
  const [aba, setAba] = useState<Aba>('agenda');
  // Dia da agenda e estado do boletim ficam aqui para continuar ao trocar de aba e voltam ao
  // inicial ao trocar de aluno; não persistem (003 research R4, 004 research R4).
  const [escolhido, setEscolhido] = useState<DiaEscolhido>(null);
  const [estadoBoletim, setEstadoBoletim] = useState<EstadoBoletim>(null);
  const [ordens, setOrdens] = useState<Record<string, OrdemDisciplinas>>({});
  const { state, select } = useSelectedStudent();
  const aluno = state.status === 'ready' ? state.aluno : null;
  const semAlunos = state.status === 'ready' && state.aluno === null;
  const dia = diaEfetivo(escolhido, aluno);
  const boletim = boletimEfetivo(estadoBoletim, aluno);
  // Seleção por "TROCAR PERFIL" num Modal sobre a casca, que fica montada (005 research R3).
  // `trocaAberta` controla o Modal; `trocaVisivel` a tela, que sai com FadeOut antes (R6).
  const [trocaAberta, setTrocaAberta] = useState(false);
  const [trocaVisivel, setTrocaVisivel] = useState(false);
  const fecharTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (fecharTimer.current) {
        clearTimeout(fecharTimer.current);
      }
    },
    [],
  );
  const abrirTroca = useCallback(() => {
    setTrocaAberta(true);
    setTrocaVisivel(true);
  }, []);
  const fecharTroca = useCallback(() => {
    setTrocaVisivel(false);
    fecharTimer.current = setTimeout(() => setTrocaAberta(false), FECHAR_MS);
  }, []);
  // Leitor de tela ouve de quem são os dados agora (009 FR-013).
  const escolher = useCallback(
    async (novo: AlunoPublico) => {
      await select(novo);
      AccessibilityInfo.announceForAccessibility(
        `Mostrando ${novo.primeiroNome}`,
      );
    },
    [select],
  );
  const escolherNaTroca = useCallback(
    async (novo: AlunoPublico) => {
      await escolher(novo);
      fecharTroca();
    },
    [escolher, fecharTroca],
  );

  const sair = useCallback(() => confirmarSaida(() => signOut()), [signOut]);

  // Voltar do Android (009 FR-002, FR-003): na seleção após o login pede confirmação para sair;
  // no BOLETIM vai para a AGENDA; na AGENDA segue o sistema (fecha o app, sessão mantida).
  const escolhendo = state.status === 'escolhendo';
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (escolhendo) {
        sair();
        return true;
      }
      if (aba === 'boletim') {
        setAba('agenda');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [escolhendo, aba, sair]);

  // Toque na aba ativa volta ao topo (009 FR-009).
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const voltarAoTopo = useCallback(
    () => scrollRef.current?.scrollTo({ y: 0, animated: true }),
    [],
  );

  // Trimestre aberto: rola só o necessário para mostrar as disciplinas (009 FR-012).
  const offsetRef = useRef(0);
  const aoRolar = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    offsetRef.current = e.nativeEvent.contentOffset.y;
  }, []);
  const revelar = useCallback(
    (view: Medivel) => {
      const scroll = scrollRef.current;
      if (!scroll) {
        return;
      }
      view.measureInWindow((_bx, by, _bw, bh) => {
        scroll.measureInWindow((_sx, sy, _sw, sh) => {
          const delta = deslocamento(
            { y: by, altura: bh },
            { y: sy, altura: sh },
            spacing.s,
          );
          if (delta > 0) {
            scroll.scrollTo({ y: offsetRef.current + delta, animated: true });
          }
        });
      });
    },
    [spacing.s],
  );

  // Puxar para atualizar só no Firebase; falha mantém os dados (009 FR-004, FR-005).
  const [atualizando, setAtualizando] = useState(false);
  const atualizar = useCallback(async () => {
    setAtualizando(true);
    try {
      await refresh();
    } catch {
      Alert.alert('Não foi possível atualizar. Tente novamente.');
    } finally {
      setAtualizando(false);
    }
  }, [refresh]);

  if (escolhendo) {
    // Sem cabeçalho nem rodapé (005 FR-009, FR-012).
    return (
      <StudentSelectScreen
        modo="apos-login"
        alunos={responsavel.alunos}
        selecionadoRm={null}
        onEscolher={novo => {
          escolher(novo);
        }}
      />
    );
  }

  return (
    <Box
      flex={1}
      backgroundColor="background"
      style={{ paddingTop: insets.top }}
    >
      <ScrollView
        key={aba}
        ref={scrollRef}
        testID="shell-scroll"
        onScroll={aoRolar}
        scrollEventThrottle={16}
        refreshControl={
          modoDados() === 'firebase' ? (
            <RefreshControl
              testID="shell-refresh"
              refreshing={atualizando}
              onRefresh={atualizar}
              tintColor={colors.primary}
              colors={[colors.primary]}
              progressBackgroundColor={colors.surface}
            />
          ) : undefined
        }
        style={styles.fill}
        contentContainerStyle={[
          styles.grow,
          { paddingBottom: spacing.contentBottom },
        ]}
      >
        <Header
          responsavel={responsavel}
          onSignOut={sair}
          onTrocarPerfil={abrirTroca}
        />
        {/* Troca de aluno: o conteúdo volta com fade (009 FR-027). */}
        <Animated.View
          key={aluno?.rm ?? 'nenhum'}
          testID="shell-conteudo-aluno"
          entering={FadeIn.duration(TROCA_ALUNO_MS).reduceMotion(
            ReduceMotion.System,
          )}
          style={styles.fill}
        >
          {aba === 'agenda' ? (
            <AgendaScreen
              aluno={aluno}
              semAlunos={semAlunos}
              dia={dia}
              onChangeDia={novo => {
                if (aluno) {
                  setEscolhido({ rm: aluno.rm, dia: novo });
                }
              }}
            />
          ) : (
            <RevelarContext.Provider value={revelar}>
              <BoletimScreen
                aluno={aluno}
                semAlunos={semAlunos}
                estado={boletim}
                ordens={ordens}
                onOrdenar={(chave, ordem) =>
                  setOrdens(atual => ({ ...atual, [chave]: ordem }))
                }
                onChangeAno={ano => {
                  if (aluno) {
                    // Trocar de ano fecha tudo (004 research R4).
                    setEstadoBoletim({ rm: aluno.rm, ano, abertos: [] });
                  }
                }}
                onSetAbertos={abertos => {
                  if (aluno && boletim) {
                    setEstadoBoletim({
                      rm: aluno.rm,
                      ano: boletim.ano,
                      abertos,
                    });
                  }
                }}
                onToggle={chave => {
                  if (aluno && boletim) {
                    const abertos = boletim.abertos.includes(chave)
                      ? boletim.abertos.filter(c => c !== chave)
                      : [...boletim.abertos, chave];
                    setEstadoBoletim({
                      rm: aluno.rm,
                      ano: boletim.ano,
                      abertos,
                    });
                  }
                }}
              />
            </RevelarContext.Provider>
          )}
        </Animated.View>
      </ScrollView>
      <TabBar aba={aba} onChange={setAba} onReselect={voltarAoTopo} />
      <Modal
        testID="student-select-modal"
        visible={trocaAberta}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={fecharTroca}
      >
        {trocaVisivel ? (
          <StudentSelectScreen
            modo="trocar"
            alunos={responsavel.alunos}
            selecionadoRm={aluno?.rm ?? null}
            onEscolher={escolherNaTroca}
            onFechar={fecharTroca}
          />
        ) : null}
      </Modal>
    </Box>
  );
}

// O Modal fecha depois do FadeOut da tela (005 research R6).
const FECHAR_MS = 200;

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flexGrow: 1 },
});
