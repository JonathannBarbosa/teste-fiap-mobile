import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { Theme } from '../theme/theme';
import Box from './Box';

const COLOR_ANIMATION_MS = 200;
const LOADING_FADE_MS = 150;
/** Pontos do carregamento (009 FR-028). */
const DOT_PULSE_MS = 400;
const DOT_STEP_MS = 150;
const DOTS = [0, 1, 2];

function Dot({ indice, cor }: { indice: number; cor: string }) {
  const opacidade = useSharedValue(0.25);
  useEffect(() => {
    opacidade.value = withDelay(
      indice * DOT_STEP_MS,
      withRepeat(
        withSequence(
          withTiming(1, { duration: DOT_PULSE_MS }),
          withTiming(0.25, { duration: DOT_PULSE_MS }),
        ),
        -1,
        false,
        undefined,
        ReduceMotion.System,
      ),
    );
  }, [indice, opacidade]);
  const estilo = useAnimatedStyle(() => ({ opacity: opacidade.value }));
  return (
    <Animated.View style={[styles.dot, { backgroundColor: cor }, estilo]} />
  );
}

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Fundo mantido, texto some e três pontos pulsam (009 FR-028). */
  loading?: boolean;
  testID?: string;
};

/** Botão de largura total preso ao rodapé, como "FAZER LOGIN" no Figma. */
export default function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  testID,
}: Props) {
  const theme = useTheme<Theme>();
  const insets = useSafeAreaInsets();
  const enabled = useSharedValue(disabled ? 0 : 1);
  const visible = useSharedValue(loading ? 0 : 1);

  useEffect(() => {
    enabled.value = withTiming(disabled ? 0 : 1, {
      duration: COLOR_ANIMATION_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [disabled, enabled]);

  useEffect(() => {
    visible.value = withTiming(loading ? 0 : 1, {
      duration: LOADING_FADE_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [loading, visible]);

  const labelStyle = useAnimatedStyle(() => ({
    opacity: visible.value,
    color: interpolateColor(
      enabled.value,
      [0, 1],
      [theme.colors.textDisabled, theme.colors.textOnPrimary],
    ),
  }));

  const { button } = theme.textVariants;
  const inactive = disabled || loading;

  return (
    <Box backgroundColor="primary" style={{ paddingBottom: insets.bottom }}>
      <Pressable
        testID={testID}
        onPress={inactive ? undefined : onPress}
        disabled={inactive}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: inactive, busy: loading }}
      >
        <Box
          minHeight={theme.sizes.buttonHeight}
          justifyContent="center"
          alignItems="center"
        >
          {loading ? (
            <Box
              testID={testID ? `${testID}-carregando` : undefined}
              flexDirection="row"
              style={styles.dots}
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden
            >
              {DOTS.map(i => (
                <Dot key={i} indice={i} cor={theme.colors.textOnPrimary} />
              ))}
            </Box>
          ) : null}
          <Animated.Text
            style={[
              {
                fontFamily: button.fontFamily,
                fontSize: button.fontSize,
                textAlign: button.textAlign,
              },
              labelStyle,
            ]}
          >
            {label}
          </Animated.Text>
        </Box>
      </Pressable>
    </Box>
  );
}

const styles = StyleSheet.create({
  dots: { position: 'absolute', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
