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
import type { BoletimAnual } from '../auth/data/responsaveis';
import { rotuloAno } from './format';

const LIST_FADE_MS = 200;
const CHEVRON_MS = 200;

// Seta do PNG do Figma sem fundo (specs/004-boletim/research.md R2; P1).
const chevron = require('../../assets/images/chevron-down.png');

type Props = {
  anos: BoletimAnual[];
  ano: string;
  onChange: (ano: string) => void;
};

/** Seletor de ano com a lista dos anos do aluno (FR-002, FR-008; research R1, R6). */
export default function YearSelector({ anos, ano, onChange }: Props) {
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

  const atual = anos.find(b => b.ano === ano) ?? anos[0];
  const rotulo = rotuloAno(atual);

  return (
    <Box marginTop="s" marginHorizontal="s" style={styles.top}>
      <Pressable
        testID="boletim-year-selector"
        // Lista de escolha com o valor atual (009 FR-023).
        accessibilityRole="combobox"
        accessibilityLabel={`Ano: ${rotulo}`}
        accessibilityState={{ expanded: aberto }}
        onPress={() => setAberto(a => !a)}
      >
        <Box
          minHeight={sizes.selectorHeight}
          backgroundColor="surface"
          borderRadius="s"
          paddingHorizontal="cardInset"
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Text variant="selector">{rotulo}</Text>
          <Animated.Image
            source={chevron}
            accessible={false}
            tintColor={colors.primary}
            style={[
              { width: sizes.chevron, height: sizes.chevron },
              chevronStyle,
            ]}
          />
        </Box>
      </Pressable>
      {aberto ? (
        <Animated.View
          testID="boletim-year-list"
          entering={FadeIn.duration(LIST_FADE_MS).reduceMotion(
            ReduceMotion.System,
          )}
          exiting={FadeOut.duration(LIST_FADE_MS).reduceMotion(
            ReduceMotion.System,
          )}
          style={[styles.list, { marginTop: spacing.dayListGap }]}
        >
          <Box backgroundColor="surface" borderRadius="s" paddingVertical="xs">
            {anos.map(b => (
              <Pressable
                key={b.ano}
                testID={`boletim-year-${b.ano}`}
                accessibilityRole="menuitem"
                accessibilityState={{ selected: b.ano === atual.ano }}
                onPress={() => {
                  setAberto(false);
                  if (b.ano !== atual.ano) {
                    onChange(b.ano);
                  }
                }}
              >
                <Box
                  minHeight={sizes.dayRowHeight}
                  paddingHorizontal="yearListInset"
                  justifyContent="center"
                >
                  <Text variant="selector">{rotuloAno(b)}</Text>
                </Box>
              </Pressable>
            ))}
          </Box>
        </Animated.View>
      ) : null}
    </Box>
  );
}

// A lista sobrepõe o primeiro trimestre (research R1); zIndex/elevation para o Android.
const styles = StyleSheet.create({
  top: { zIndex: 1, elevation: 1 },
  // Logo abaixo do seletor, mesmo se a fonte grande o deixar mais alto (009 FR-022).
  list: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    zIndex: 1,
    elevation: 1,
  },
});
