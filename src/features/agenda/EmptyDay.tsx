import React from 'react';
import { Image, Pressable } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';

const EMPTY_FADE_MS = 300;

// Imagem original do Figma (docs/figma/no-classroom-original.png) com o recorte do nó: 328 × 208 do topo.
const ilustracao = require('../../assets/images/empty-day.png');

type Props = {
  /** Atalho para o próximo dia com aulas; sem ele, só o estado do Figma (009 FR-021). */
  onProximoDia?: () => void;
};

/** Estado "Sem aulas neste dia" do Figma (FR-007). */
export default function EmptyDay({ onProximoDia }: Props) {
  const { sizes, spacing } = useTheme<Theme>();
  return (
    <Animated.View
      entering={FadeIn.duration(EMPTY_FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
      <Box
        testID="agenda-empty"
        alignItems="center"
        marginTop="emptyIllustrationTop"
      >
        <Image
          source={ilustracao}
          accessible={false}
          style={{
            width: sizes.emptyIllustrationWidth,
            height: sizes.emptyIllustrationHeight,
          }}
        />
        <Text variant="emptyDay" marginTop="emptyTextTop">
          Sem aulas neste dia
        </Text>
        {onProximoDia ? (
          <Pressable
            testID="agenda-next-day"
            accessibilityRole="button"
            accessibilityLabel="Ver o próximo dia com aulas"
            hitSlop={spacing.s}
            onPress={onProximoDia}
            style={{ marginTop: spacing.m }}
          >
            <Text variant="actionAccent">VER PRÓXIMO DIA COM AULAS</Text>
          </Pressable>
        ) : null}
      </Box>
    </Animated.View>
  );
}
