import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  type LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { MenuView } from '@react-native-menu/menu';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  LinearTransition,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';
import type { Trimestre } from '../auth/data/responsaveis';
import {
  ORDENS,
  ordenarDisciplinas,
  rotuloTrimestre,
  type OrdemDisciplinas,
} from './format';
import SubjectRow from './SubjectRow';
import { useRevelar } from '../shell/revelar';

const FADE_MS = 200;
const CHEVRON_MS = 200;
/** Fechar o trimestre: a lista encolhe até sumir (009 FR-031). */
const FECHAR_MS = 250;
/** Cascata das disciplinas (009 FR-026). */
const CASCATA_MS = 200;
const CASCATA_PASSO_MS = 30;

const chevron = require('../../assets/images/chevron-down.png');
const filtro = require('../../assets/images/filter.png');

type Props = {
  trimestre: Trimestre;
  abertos: string[];
  onToggle: (chave: string) => void;
  /** VER TODAS / FECHAR TODAS: troca a lista de abertos de uma vez (009 FR-014). */
  onSetAbertos: (abertos: string[]) => void;
  /** Ordem das disciplinas deste trimestre (009 FR-020). */
  ordem?: OrdemDisciplinas;
  onOrdenar?: (ordem: OrdemDisciplinas) => void;
};

/**
 * Cartão do trimestre e, aberto, as disciplinas (FR-003, FR-004; research R1, R6). 16 entre
 * cartões fechados e 34 depois da última disciplina de uma lista aberta (Figma).
 */
export default function TrimesterCard({
  trimestre,
  abertos,
  onToggle,
  onSetAbertos,
  ordem = 'original',
  onOrdenar,
}: Props) {
  const { colors, sizes, spacing } = useTheme<Theme>();
  const chave = `t${trimestre.trimestre}`;
  const aberto = abertos.includes(chave);
  const giro = useSharedValue(aberto ? 180 : 0);

  useEffect(() => {
    giro.value = withTiming(aberto ? 180 : 0, {
      duration: CHEVRON_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [aberto, giro]);

  // Fechar: a lista fica montada enquanto encolhe e esmaece; depois sai (009 FR-031).
  const [listaMontada, setListaMontada] = useState(aberto);
  const alturaMedida = useRef(0);
  const alturaLista = useSharedValue(-1); // -1: altura automática
  const opacidadeLista = useSharedValue(1);
  useEffect(() => {
    if (aberto) {
      alturaLista.value = -1;
      opacidadeLista.value = 1;
      setListaMontada(true);
      return;
    }
    if (!listaMontada) {
      return;
    }
    const opcoes = {
      duration: FECHAR_MS,
      easing: Easing.inOut(Easing.cubic),
      reduceMotion: ReduceMotion.System,
    };
    alturaLista.value = alturaMedida.current;
    alturaLista.value = withTiming(0, opcoes);
    opacidadeLista.value = withTiming(0, opcoes);
    const timer = setTimeout(() => setListaMontada(false), FECHAR_MS);
    return () => clearTimeout(timer);
  }, [aberto, listaMontada, alturaLista, opacidadeLista]);
  // Sempre devolve height e overflow: o Reanimated não desfaz uma chave que some do estilo,
  // e a altura 0 do fechamento ficaria presa ao reabrir.
  const listaStyle = useAnimatedStyle(() => {
    const auto = alturaLista.value < 0;
    return {
      height: auto ? 'auto' : alturaLista.value,
      overflow: auto ? 'visible' : 'hidden',
      opacity: opacidadeLista.value,
    };
  });

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${giro.value}deg` }],
  }));

  const rotulo = rotuloTrimestre(trimestre.trimestre);
  const chavesDisciplinas = trimestre.disciplinas.map(
    (_, i) => `${chave}:${i}`,
  );
  const todasAbertas =
    chavesDisciplinas.length > 0 &&
    chavesDisciplinas.every(c => abertos.includes(c));
  const alvo = {
    top: spacing.s,
    bottom: spacing.s,
    left: spacing.xs,
    right: spacing.xs,
  };
  const alternarTodas = () => {
    const outras = abertos.filter(c => !chavesDisciplinas.includes(c));
    onSetAbertos(todasAbertas ? outras : [...outras, ...chavesDisciplinas]);
  };

  // Ao abrir, depois da animação, pede à casca para mostrar as disciplinas (009 FR-012). Só na
  // abertura por toque: reabrir a aba com o trimestre já aberto não rola.
  const revelar = useRevelar();
  const cartaoRef = useRef<React.ComponentRef<typeof View>>(null);
  const abriuAgora = useRef(false);
  useEffect(() => {
    if (!aberto || !abriuAgora.current) {
      return;
    }
    abriuAgora.current = false;
    const timer = setTimeout(() => {
      if (cartaoRef.current) {
        revelar(cartaoRef.current);
      }
    }, FADE_MS + 50);
    return () => clearTimeout(timer);
  }, [aberto, revelar]);

  // Sem transição de layout no cartão: ela brigava com a altura animada do fechamento e
  // escondia os trimestres de baixo durante a animação (009 FR-031).
  return (
    <Animated.View>
      <Box
        ref={cartaoRef}
        collapsable={false}
        marginTop="s"
        marginHorizontal="s"
      >
        <Pressable
          testID={`boletim-trimester-${trimestre.trimestre}`}
          accessibilityRole="button"
          accessibilityLabel={rotulo}
          accessibilityState={{ expanded: aberto }}
          onPress={() => {
            abriuAgora.current = !aberto;
            if (aberto) {
              // Fechar o trimestre recolhe também as disciplinas dele (009 FR-015).
              onSetAbertos(
                abertos.filter(
                  c => c !== chave && !chavesDisciplinas.includes(c),
                ),
              );
            } else {
              onToggle(chave);
            }
          }}
        >
          <Box
            minHeight={sizes.trimesterHeight}
            backgroundColor="card"
            borderRadius="card"
            paddingHorizontal="cardInset"
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Text variant="trimesterLabel">{rotulo}</Text>
            <Animated.Image
              source={chevron}
              accessible={false}
              tintColor={colors.primary}
              style={[
                { width: sizes.chevron, height: sizes.chevron },
                chevronStyle,
              ]}
            />
          </Box>
        </Pressable>
        {aberto || listaMontada ? (
          // Entrada no invólucro; altura e opacidade do fechamento no filho (Reanimated não
          // mistura animação de layout com estilo animado no mesmo componente).
          <Animated.View
            entering={FadeIn.duration(FADE_MS).reduceMotion(
              ReduceMotion.System,
            )}
          >
            <Animated.View
              testID={`boletim-trimester-${trimestre.trimestre}-lista`}
              onLayout={(e: LayoutChangeEvent) => {
                if (aberto) {
                  alturaMedida.current = e.nativeEvent.layout.height;
                }
              }}
              style={listaStyle}
            >
              {/* Figma: 1ª disciplina 16 abaixo do cartão; 34 da última até o próximo cartão. */}
              <Box paddingTop="subjectListTop" marginBottom="subjectListBottom">
                {chavesDisciplinas.length > 1 ? (
                  // Barra da lista: VER TODAS à esquerda, ordenar à direita (009 FR-014, FR-020).
                  <Box
                    testID={`boletim-toolbar-${trimestre.trimestre}`}
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    paddingLeft="subjectInset"
                    paddingRight="cardInset"
                    paddingVertical="xs"
                  >
                    <Pressable
                      testID={`boletim-all-${trimestre.trimestre}`}
                      accessibilityRole="button"
                      accessibilityLabel={
                        todasAbertas
                          ? `Fechar todas as disciplinas do ${rotulo.toLowerCase()}`
                          : `Ver todas as disciplinas do ${rotulo.toLowerCase()}`
                      }
                      hitSlop={alvo}
                      onPress={alternarTodas}
                    >
                      <Text variant="actionAccent">
                        {todasAbertas ? 'FECHAR TODAS' : 'VER TODAS'}
                      </Text>
                    </Pressable>
                    <MenuView
                      testID={`boletim-sort-${trimestre.trimestre}`}
                      title="Ordenar disciplinas"
                      isAnchoredToRight
                      themeVariant="dark"
                      hitSlop={alvo}
                      actions={ORDENS.map(o => ({
                        id: o.id,
                        title: o.titulo,
                        // Android: texto branco sobre o fundo escuro do menu (009 FR-032).
                        titleColor: colors.textPrimary,
                        state: o.id === ordem ? 'on' : 'off',
                      }))}
                      onPressAction={({ nativeEvent }) => {
                        const escolhida = ORDENS.find(
                          o => o.id === nativeEvent.event,
                        );
                        if (escolhida) {
                          onOrdenar?.(escolhida.id);
                        }
                      }}
                    >
                      <View
                        accessible
                        accessibilityRole="button"
                        accessibilityLabel={`Ordenar disciplinas do ${rotulo.toLowerCase()}`}
                        accessibilityValue={{
                          text: ORDENS.find(o => o.id === ordem)?.titulo,
                        }}
                        style={styles.ordenar}
                      >
                        <Image
                          source={filtro}
                          accessible={false}
                          tintColor={colors.primary}
                          style={{
                            width: sizes.chevron,
                            height: sizes.chevron,
                          }}
                        />
                        <Text variant="actionAccent" marginLeft="xs">
                          {ORDENS.find(o => o.id === ordem)?.rotulo}
                        </Text>
                      </View>
                    </MenuView>
                  </Box>
                ) : null}
                {ordenarDisciplinas(trimestre.disciplinas, ordem).map(
                  ({ disciplina: d, indice: i }, posicao) => {
                    const chaveDisciplina = `${chave}:${i}`;
                    // Cascata ao abrir o trimestre (009 FR-026): só na montagem; reordenar
                    // mantém as chaves e não repete a entrada.
                    return (
                      <Animated.View
                        key={`${i}-${d.nome}`}
                        entering={FadeInDown.duration(CASCATA_MS)
                          .delay(posicao * CASCATA_PASSO_MS)
                          .reduceMotion(ReduceMotion.System)}
                        // Abrir ou fechar uma disciplina: as linhas de baixo deslizam (009 FR-030).
                        layout={LinearTransition.duration(FADE_MS).reduceMotion(
                          ReduceMotion.System,
                        )}
                      >
                        <SubjectRow
                          trimestre={trimestre.trimestre}
                          indice={i}
                          disciplina={d}
                          aberta={abertos.includes(chaveDisciplina)}
                          onToggle={() => onToggle(chaveDisciplina)}
                        />
                      </Animated.View>
                    );
                  },
                )}
              </Box>
            </Animated.View>
          </Animated.View>
        ) : null}
      </Box>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  ordenar: { flexDirection: 'row', alignItems: 'center' },
});
