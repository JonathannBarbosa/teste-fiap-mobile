import React from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Box from '../../../components/Box';
import PrimaryButton from '../../../components/PrimaryButton';
import Text from '../../../components/Text';

const FADE_MS = 300;

type Props = {
  /** Com ele, "TENTAR NOVAMENTE" no rodapé, como o botão do login (009 FR-006, FR-007). */
  onRetry?: () => void;
};

/**
 * Dados que não carregam: mensagem no lugar do login (specs/007-cenarios-de-erro FR-006). Sem
 * onRetry no JSON inválido, porque tentar de novo não muda o arquivo (009 FR-008).
 */
export default function DataErrorScreen({ onRetry }: Props) {
  return (
    <Box flex={1} backgroundColor="background">
      <Box flex={1} justifyContent="center" paddingHorizontal="screenPadding">
        <Animated.View
          entering={FadeIn.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
        >
          <Text testID="data-error" variant="emptyDay">
            Não foi possível carregar os dados.
          </Text>
        </Animated.View>
      </Box>
      {onRetry ? (
        <PrimaryButton
          testID="data-error-retry"
          label="TENTAR NOVAMENTE"
          onPress={onRetry}
        />
      ) : null}
    </Box>
  );
}
