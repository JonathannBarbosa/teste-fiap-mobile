import React, { forwardRef, useEffect } from 'react';
import type { ComponentRef } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import type { TextInputProps } from 'react-native';
import { useTheme } from '@shopify/restyle';
import Animated, {
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { Theme } from '../theme/theme';
import Box from './Box';
import Text from './Text';

const LINE_ANIMATION_MS = 200;

type Props = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label: string;
  value: string;
  /** Exibe `*` por caractere, como no Figma (research R9b). */
  masked?: boolean;
  /** Elemento à direita do valor, sem deslocar o texto centralizado (ex.: olho da senha). */
  trailing?: React.ReactNode;
};

/** Campo do Figma: rótulo centralizado, valor centralizado e linha embaixo. */
const UnderlineField = forwardRef<ComponentRef<typeof TextInput>, Props>(
  ({ label, value, masked = false, trailing, ...inputProps }, ref) => {
    const theme = useTheme<Theme>();
    const filled = useSharedValue(value.length > 0 ? 1 : 0);

    useEffect(() => {
      filled.value = withTiming(value.length > 0 ? 1 : 0, {
        duration: LINE_ANIMATION_MS,
        reduceMotion: ReduceMotion.System,
      });
    }, [value, filled]);

    const lineStyle = useAnimatedStyle(() => ({
      backgroundColor: interpolateColor(
        filled.value,
        [0, 1],
        [theme.colors.lineInactive, theme.colors.textPrimary],
      ),
    }));

    const { inputValue } = theme.textVariants;
    const inputStyle = {
      fontFamily: inputValue.fontFamily,
      fontSize: inputValue.fontSize,
      textAlign: inputValue.textAlign,
      color: masked ? 'transparent' : theme.colors[inputValue.color],
      padding: theme.spacing.none,
    } as const;

    return (
      <Box height={theme.sizes.fieldHeight} justifyContent="space-between">
        <Text variant="label">{label}</Text>
        <Box justifyContent="center">
          <TextInput
            ref={ref}
            value={value}
            caretHidden={masked}
            selectionColor={theme.colors.primary}
            style={inputStyle}
            {...inputProps}
          />
          {masked ? (
            <Box
              style={StyleSheet.absoluteFill}
              justifyContent="center"
              pointerEvents="none"
            >
              <Text variant="inputValue" importantForAccessibility="no">
                {'*'.repeat(value.length)}
              </Text>
            </Box>
          ) : null}
          {trailing ? (
            <Box
              position="absolute"
              style={{
                right: theme.spacing.none,
                top: theme.spacing.none,
                bottom: theme.spacing.none,
              }}
              justifyContent="center"
            >
              {trailing}
            </Box>
          ) : null}
        </Box>
        <Animated.View style={[{ height: theme.sizes.hairline }, lineStyle]} />
      </Box>
    );
  },
);

export default UnderlineField;
