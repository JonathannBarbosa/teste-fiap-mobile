import React, { useEffect } from 'react';
import { Pressable } from 'react-native';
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

const FADE_MS = 200;
const CHEVRON_MS = 200;

const chevron = require('../../assets/images/chevron-down.png');

type Props = {
  trimestre: Trimestre;
  abertos: string[];
  onToggle: (chave: string) => void;
};

/**
 * Cartão do trimestre e, aberto, as disciplinas (FR-003, FR-004; research R1, R6). 16 entre
 * cartões fechados e 24 depois de uma lista aberta (P3).
 */
export default function TrimesterCard({ trimestre, abertos, onToggle }: Props) {
  const { colors, sizes } = useTheme<Theme>();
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

  return (
    <Animated.View
      layout={LinearTransition.duration(FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
      <Box marginTop="s" marginHorizontal="s">
        <Pressable
          testID={`boletim-trimester-${trimestre.trimestre}`}
          accessibilityRole="button"
          accessibilityLabel={rotulo}
          accessibilityState={{ expanded: aberto }}
          onPress={() => onToggle(chave)}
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
                { width: sizes.chevronWidth, height: sizes.chevronHeight },
                chevronStyle,
              ]}
            />
          </Box>
        </Pressable>
        {aberto ? (
          <Animated.View
            entering={FadeIn.duration(FADE_MS).reduceMotion(
              ReduceMotion.System,
            )}
            exiting={FadeOut.duration(FADE_MS).reduceMotion(
              ReduceMotion.System,
            )}
          >
            {/* 24 até o próximo cartão = 8 aqui + 16 do marginTop dele (P3). */}
            <Box paddingTop="subjectListTop" marginBottom="xs">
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
