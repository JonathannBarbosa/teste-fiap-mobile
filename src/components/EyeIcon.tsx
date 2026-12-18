import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { Theme } from '../theme/theme';

const SLASH_ROTATION = '-45deg';

/**
 * Olho desenhado com View, sem dependência de ícones (ADR 0002).
 * `open`: senha visível. Fechado: olho com traço diagonal.
 */
export default function EyeIcon({ open }: { open: boolean }) {
  const { sizes, colors } = useTheme<Theme>();
  const color = open ? colors.textPrimary : colors.lineInactive;

  return (
    <View
      style={[styles.center, { width: sizes.icon, height: sizes.icon }]}
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={[
          styles.center,
          {
            width: sizes.icon,
            height: sizes.iconEyeHeight,
            borderRadius: sizes.icon,
            borderWidth: sizes.iconStroke,
            borderColor: color,
          },
        ]}
      >
        <View
          style={{
            width: sizes.iconPupil,
            height: sizes.iconPupil,
            borderRadius: sizes.iconPupil,
            backgroundColor: color,
          }}
        />
      </View>
      {open ? null : (
        <View
          style={[
            styles.slash,
            {
              width: sizes.iconStroke,
              height: sizes.icon,
              backgroundColor: color,
              transform: [{ rotate: SLASH_ROTATION }],
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  slash: { position: 'absolute' },
});
