import React, { useEffect, useRef } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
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
import { rotuloTrimestre } from './format';
import SubjectRow from './SubjectRow';
import { useRevelar } from '../shell/revelar';

const FADE_MS = 200;
const CHEVRON_MS = 200;

const chevron = require('../../assets/images/chevron-down.png');

type Props = {
  trimestre: Trimestre;
  abertos: string[];
  onToggle: (chave: string) => void;
  /** VER TODAS / FECHAR TODAS: troca a lista de abertos de uma vez (009 FR-014). */
  onSetAbertos: (abertos: string[]) => void;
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

  return (
    <Animated.View
      layout={LinearTransition.duration(FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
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
            height={sizes.trimesterHeight}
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
        {aberto && chavesDisciplinas.length > 1 ? (
          // Ação do cabeçalho do trimestre aberto, à esquerda da seta e fora do toque do cartão:
          // abre ou fecha todas as disciplinas dele (009 FR-014).
          <Box
            position="absolute"
            top={0}
            right={0}
            height={sizes.trimesterHeight}
            justifyContent="center"
            style={{
              paddingRight: spacing.cardInset + sizes.chevron + spacing.s,
            }}
          >
            <Pressable
              testID={`boletim-all-${trimestre.trimestre}`}
              accessibilityRole="button"
              accessibilityLabel={
                todasAbertas
                  ? `Fechar todas as disciplinas do ${rotulo.toLowerCase()}`
                  : `Ver todas as disciplinas do ${rotulo.toLowerCase()}`
              }
              hitSlop={{
                top: spacing.s,
                bottom: spacing.s,
                left: spacing.xs,
                right: spacing.xs,
              }}
              onPress={alternarTodas}
            >
              <Text variant="actionAccent">
                {todasAbertas ? 'FECHAR TODAS' : 'VER TODAS'}
              </Text>
            </Pressable>
          </Box>
        ) : null}
        {aberto ? (
          <Animated.View
            entering={FadeIn.duration(FADE_MS).reduceMotion(
              ReduceMotion.System,
            )}
            exiting={FadeOut.duration(FADE_MS).reduceMotion(
              ReduceMotion.System,
            )}
          >
            {/* Figma: 1ª disciplina 16 abaixo do cartão; 34 da última até o próximo cartão. */}
            <Box paddingTop="subjectListTop" marginBottom="subjectListBottom">
              {trimestre.disciplinas.map((d, i) => {
                const chaveDisciplina = `${chave}:${i}`;
                return (
                  <SubjectRow
                    key={`${i}-${d.nome}`}
                    trimestre={trimestre.trimestre}
                    indice={i}
                    disciplina={d}
                    aberta={abertos.includes(chaveDisciplina)}
                    onToggle={() => onToggle(chaveDisciplina)}
                  />
                );
              })}
            </Box>
          </Animated.View>
        ) : null}
      </Box>
    </Animated.View>
  );
}
