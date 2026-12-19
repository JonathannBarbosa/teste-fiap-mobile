import React from 'react';
import { ScrollView } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';
import type { Aula } from '../auth/data/responsaveis';

const LESSONS_FADE_MS = 200;

/**
 * Aulas do dia (FR-002, FR-003, FR-009). Medidas do PNG 1:1 do Figma
 * (specs/003-agenda/research.md R1, R8): primeira aula 24 abaixo do seletor, marcador a 16 da
 * borda do seletor, horário 11 depois do marcador, disciplina 8 abaixo, 16 entre aulas.
 */
export default function LessonList({ aulas }: { aulas: Aula[] }) {
  const { sizes, spacing } = useTheme<Theme>();
  return (
    <Animated.View
      style={styles.fill}
      entering={FadeIn.duration(LESSONS_FADE_MS).reduceMotion(
        ReduceMotion.System,
      )}
    >
      <ScrollView
        testID="agenda-lessons"
        contentContainerStyle={{
          paddingTop: spacing.screenPadding,
          paddingHorizontal: spacing.screenPadding + spacing.s,
          paddingBottom: spacing.s,
        }}
      >
        {aulas.map((aula, index) => (
          <Box
            key={`${index}-${aula.horario}`}
            testID={`agenda-lesson-${index}`}
            marginBottom="s"
          >
            <Box flexDirection="row" alignItems="center">
              <Box
                width={sizes.lessonMarker}
                height={sizes.lessonMarker}
                borderRadius="s"
                borderWidth={1}
                borderColor="textPrimary"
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
      </ScrollView>
    </Animated.View>
  );
}

const styles = { fill: { flex: 1 } } as const;
