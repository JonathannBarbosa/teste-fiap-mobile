import React from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Box from '../../../components/Box';
import Text from '../../../components/Text';

const FADE_MS = 300;

/** Dados fora do formato: mensagem no lugar do login (specs/007-cenarios-de-erro FR-006). */
export default function DataErrorScreen() {
  return (
    <Box
      flex={1}
      backgroundColor="background"
      justifyContent="center"
      paddingHorizontal="screenPadding"
    >
      <Animated.View
        entering={FadeIn.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
      >
        <Text testID="data-error" variant="emptyDay">
          Não foi possível carregar os dados.
        </Text>
      </Animated.View>
    </Box>
  );
}
