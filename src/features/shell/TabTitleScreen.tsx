import React from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Aba } from './TabBar';

const TITLE_FADE_MS = 200;

const TITLES: Record<Aba, string> = {
  agenda: 'AGENDA',
  boletim: 'BOLETIM',
};

/**
 * Conteúdo provisório das abas: só o título, até as features 003 e 004 (FR-013).
 * Estilo do título provisório até a pendência P2 (specs/002-cabecalho-rodape/research.md R11).
 */
export default function TabTitleScreen({ aba }: { aba: Aba }) {
  return (
    <Box flex={1} paddingTop="titleTop">
      <Animated.View
        key={aba}
        entering={FadeIn.duration(TITLE_FADE_MS).reduceMotion(
          ReduceMotion.System,
        )}
      >
        <Text
          testID="page-title"
          variant="pageTitle"
          accessibilityRole="header"
        >
          {TITLES[aba]}
        </Text>
      </Animated.View>
    </Box>
  );
}
