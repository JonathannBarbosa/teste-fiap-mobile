import React from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Text from '../../components/Text';

const TITLE_FADE_MS = 200;

/**
 * Título da página ("AGENDA", "BOLETIM"). Estilo provisório até a pendência P2
 * (specs/002-cabecalho-rodape/research.md R11).
 */
export default function PageTitle({ children }: { children: string }) {
  return (
    <Animated.View
      key={children}
      entering={FadeIn.duration(TITLE_FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
      <Text testID="page-title" variant="pageTitle" accessibilityRole="header">
        {children}
      </Text>
    </Animated.View>
  );
}
