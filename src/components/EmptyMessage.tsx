import React from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Box from './Box';
import Text from './Text';

// Mensagem de informação faltando, no estilo de "Sem aulas neste dia" (specs/007-cenarios-de-erro).
const FADE_MS = 300;

export default function EmptyMessage({ children }: { children: string }) {
  return (
    <Animated.View
      entering={FadeIn.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
    >
      <Box marginTop="m" paddingHorizontal="screenPadding">
        <Text testID="empty-message" variant="emptyDay">
          {children}
        </Text>
      </Box>
    </Animated.View>
  );
}
