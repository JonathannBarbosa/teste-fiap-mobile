import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';
import { formatDia } from './dates';

const LIST_FADE_MS = 200;
const CHEVRON_MS = 200;

// Seta do PNG do Figma sem fundo, pintada com tintColor (specs/004-boletim/research.md R2; P1).
const chevron = require('../../assets/images/chevron-down.png');

type Props = {
  dias: string[];
  dia: string;
  onChange: (dia: string) => void;
};

/** Seletor de dia com a lista dos dias da agenda (FR-004 a FR-006, research R1 e R5). */
export default function DaySelector({ dias, dia, onChange }: Props) {
  const { colors, sizes, spacing } = useTheme<Theme>();
  const [aberto, setAberto] = useState(false);
  const giro = useSharedValue(0);

  useEffect(() => {
    giro.value = withTiming(aberto ? 180 : 0, {
      duration: CHEVRON_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [aberto, giro]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${giro.value}deg` }],
  }));

  const formatado = formatDia(dia);

  return (
    <Box marginTop="m" marginHorizontal="screenPadding" style={styles.top}>
      <Pressable
        testID="agenda-day-selector"
        accessibilityRole="button"
        accessibilityLabel={`Dia: ${formatado}`}
        accessibilityState={{ expanded: aberto }}
        onPress={() => setAberto(a => !a)}
      >
        <Box
          height={sizes.selectorHeight}
          backgroundColor="surface"
          borderRadius="s"
          paddingHorizontal="s"
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Text variant="selector">{formatado}</Text>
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
          testID="agenda-day-list"
          entering={FadeIn.duration(LIST_FADE_MS).reduceMotion(
            ReduceMotion.System,
          )}
          exiting={FadeOut.duration(LIST_FADE_MS).reduceMotion(
            ReduceMotion.System,
          )}
          style={[
            styles.list,
            { top: sizes.selectorHeight + spacing.dayListGap },
          ]}
        >
          <Box backgroundColor="surface" borderRadius="s" paddingVertical="xs">
            {dias.map(d => (
              <Pressable
                key={d}
                testID={`agenda-day-${d}`}
                accessibilityRole="button"
                accessibilityState={{ selected: d === dia }}
                onPress={() => {
                  setAberto(false);
                  if (d !== dia) {
                    onChange(d);
                  }
                }}
              >
                <Box
                  height={sizes.dayRowHeight}
                  paddingHorizontal="s"
                  justifyContent="center"
                >
                  <Text variant="selector">{formatDia(d)}</Text>
                </Box>
              </Pressable>
            ))}
          </Box>
        </Animated.View>
      ) : null}
    </Box>
  );
}

// A lista sobrepõe as aulas (research R5); zIndex/elevation para o Android.
const styles = StyleSheet.create({
  top: { zIndex: 1, elevation: 1 },
  list: { position: 'absolute', left: 0, right: 0, zIndex: 1, elevation: 1 },
});
