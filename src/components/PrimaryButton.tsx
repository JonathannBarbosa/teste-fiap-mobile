import React, { useEffect } from 'react';
import { Pressable } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { Theme } from '../theme/theme';
import Box from './Box';

const COLOR_ANIMATION_MS = 200;
const LOADING_FADE_MS = 150;

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Figma 3:1232: fundo mantido, sem texto (visual final pendente, research R2). */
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
