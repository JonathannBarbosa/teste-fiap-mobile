import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';
import type { Aula } from '../auth/data/responsaveis';
import { horarioFalado, resumoDoDia } from './dates';

const LESSONS_FADE_MS = 200;

/**
 * Aulas do dia (FR-002, FR-003, FR-009). Medidas do PNG 1:1 do Figma
 * (specs/003-agenda/research.md R1, R8): primeira aula 24 abaixo do seletor, marcador a 16 da
 * borda do seletor, horário 11 depois do marcador, disciplina 8 abaixo, 16 entre aulas.
 * Sem rolagem própria: a casca rola a tela inteira (specs/004-boletim/research.md R5).
 */
export default function LessonList({ aulas }: { aulas: Aula[] }) {
  const { sizes, spacing } = useTheme<Theme>();
  return (
    <Animated.View
      entering={FadeIn.duration(LESSONS_FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
      <View
        testID="agenda-lessons"
        style={{
          paddingTop: spacing.screenPadding,
          paddingHorizontal: spacing.screenPadding + spacing.s,
        }}
      >
        {/* Resumo lido antes da lista; sem tamanho visível (009 FR-016). */}
        <View
          testID="agenda-summary"
          accessible
          accessibilityLabel={resumoDoDia(aulas)}
          style={styles.resumo}
        />
        {aulas.map((aula, index) => (
          <Box
            key={`${index}-${aula.horario}`}
            testID={`agenda-lesson-${index}`}
            marginBottom="s"
            accessible
            accessibilityLabel={`${horarioFalado(aula.horario)}, ${
              aula.disciplina
            }`}
          >
            <Box flexDirection="row" alignItems="center">
              <Box
                width={sizes.lessonMarker}
                height={sizes.lessonMarker}
                borderRadius="s"
                borderWidth={1}
                borderColor="lessonMarker"
              />
              <Text variant="lessonTime" marginLeft="markerGap">
                {aula.horario}
              </Text>
            </Box>
            <Box flexDirection="row" marginTop="xs">
              <Box width={sizes.lessonMarker} />
              <Text variant="lessonSubject" marginLeft="markerGap">
                {aula.disciplina}
              </Text>
            </Box>
          </Box>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // 1×1 no canto: leitores de tela ignoram elementos sem área.
  resumo: { position: 'absolute', top: 0, left: 0, width: 1, height: 1 },
});
