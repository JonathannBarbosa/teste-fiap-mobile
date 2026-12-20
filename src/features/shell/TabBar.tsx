import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Box from '../../components/Box';
import type { Theme } from '../../theme/theme';

export type Aba = 'agenda' | 'boletim';

// FR-010, SC-004: a cor começa a mudar no quadro do toque e leva 200 ms (≤ 400 ms).
const COLOR_MS = 200;

const TABS: { aba: Aba; label: string; a11y: string; icon: number }[] = [
  {
    aba: 'agenda',
    label: 'AGENDA',
    a11y: 'Agenda',
    icon: require('../../assets/images/icon-agenda.png'),
  },
  {
    aba: 'boletim',
    label: 'BOLETIM',
    a11y: 'Boletim',
    icon: require('../../assets/images/icon-boletim.png'),
  },
];

function Tab({
  label,
  a11y,
  icon,
  selected,
  onPress,
  testID,
}: {
  label: string;
  a11y: string;
  icon: number;
  selected: boolean;
  onPress: () => void;
  testID: string;
}) {
  const theme = useTheme<Theme>();
  const progress = useSharedValue(selected ? 1 : 0);
  const inactive = theme.colors.textPrimary;
  const active = theme.colors.primary;

  useEffect(() => {
    progress.value = withTiming(selected ? 1 : 0, {
      duration: COLOR_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [selected, progress]);

  const iconStyle = useAnimatedStyle(() => ({
    tintColor: interpolateColor(progress.value, [0, 1], [inactive, active]),
  }));
  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [inactive, active]),
  }));

  const { tabLabel } = theme.textVariants;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="tab"
      accessibilityLabel={a11y}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.tab,
        {
          height: theme.sizes.tabBarHeight,
          paddingTop: theme.spacing.tabIconTop,
        },
      ]}
    >
      <Animated.Image
        source={icon}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
        style={[
          { width: theme.sizes.tabIcon, height: theme.sizes.tabIcon },
          iconStyle,
        ]}
      />
      <Animated.Text
        style={[
          {
            marginTop: theme.spacing.xxs,
            fontFamily: tabLabel.fontFamily,
            fontSize: tabLabel.fontSize,
            lineHeight: tabLabel.lineHeight,
            textAlign: tabLabel.textAlign,
          },
          labelStyle,
        ]}
        // Altura do rodapé fixa no Figma: a fonte cresce até 1,3x (009 FR-022).
        maxFontSizeMultiplier={MAX_ESCALA_FONTE}
      >
        {label}
      </Animated.Text>
    </Pressable>
  );
}

type Props = {
  aba: Aba;
  onChange: (aba: Aba) => void;
  /** Toque na aba já ativa: a casca volta ao topo (009 FR-009). */
  onReselect?: () => void;
};

/** Rodapé do Figma (nó 3:180): AGENDA e BOLETIM, aba ativa em turquesa (FR-005, FR-006). */
const MAX_ESCALA_FONTE = 1.3;

export default function TabBar({ aba, onChange, onReselect }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Box
      flexDirection="row"
      backgroundColor="tabBarBackground"
      style={{ paddingBottom: insets.bottom }}
      accessibilityRole="tablist"
    >
      {TABS.map(tab => {
        const selected = tab.aba === aba;
        return (
          <Tab
            key={tab.aba}
            testID={`tab-${tab.aba}`}
            label={tab.label}
            a11y={tab.a11y}
            icon={tab.icon}
            selected={selected}
            onPress={() => {
              if (selected) {
                onReselect?.();
              } else {
                onChange(tab.aba);
              }
            }}
          />
        );
      })}
    </Box>
  );
}

const styles = StyleSheet.create({
  tab: { flex: 1, alignItems: 'center' },
});
