import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, type LayoutChangeEvent } from 'react-native';
import { useTheme } from '@shopify/restyle';
import Animated, {
  Easing,
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Box from '../../../components/Box';
import type { Theme } from '../../../theme/theme';
import type { TipoLogin } from '../data/dataSource';

const OPCOES: readonly TipoLogin[] = ['cpf', 'email'];
const ROTULOS: Record<TipoLogin, string> = { cpf: 'CPF', email: 'E-MAIL' };
const DURACAO_MS = 250;

type Props = {
  tipo: TipoLogin;
  disabled?: boolean;
  onChange: (tipo: TipoLogin) => void;
};

function Aba({
  opcao,
  indice,
  posicao,
  selecionada,
  disabled,
  onPress,
}: {
  opcao: TipoLogin;
  indice: number;
  posicao: SharedValue<number>;
  selecionada: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  const theme = useTheme<Theme>();
  const { loginTab } = theme.textVariants;
  // A cor acompanha o traço: turquesa na aba ativa, cinza na outra (009 FR-025).
  const corStyle = useAnimatedStyle(() => ({
    color: interpolateColor(
      Math.abs(posicao.value - indice),
      [0, 1],
      [theme.colors.primary, theme.colors.textDisabled],
    ),
  }));
  return (
    <Pressable
      testID={`login-tipo-${opcao}`}
      accessibilityRole="tab"
      accessibilityLabel={
        opcao === 'cpf' ? 'Entrar com CPF' : 'Entrar com e-mail'
      }
      accessibilityState={{ selected: selecionada, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.aba, { paddingVertical: theme.spacing.s }]}
    >
      <Animated.Text
        maxFontSizeMultiplier={1.5}
        style={[
          { fontFamily: loginTab.fontFamily, fontSize: loginTab.fontSize },
          corStyle,
        ]}
      >
        {ROTULOS[opcao]}
      </Animated.Text>
    </Pressable>
  );
}

/**
 * Abas "CPF" e "E-MAIL" do login no modo Firebase, com traço turquesa que desliza até a aba
 * escolhida (009 FR-025). Na largura dos campos, com a mesma linha fina deles embaixo.
 */
export default function LoginTypeTabs({ tipo, disabled, onChange }: Props) {
  const theme = useTheme<Theme>();
  const [largura, setLargura] = useState(0);
  const posicao = useSharedValue(OPCOES.indexOf(tipo));

  useEffect(() => {
    posicao.value = withTiming(OPCOES.indexOf(tipo), {
      duration: DURACAO_MS,
      easing: Easing.out(Easing.cubic),
      reduceMotion: ReduceMotion.System,
    });
  }, [tipo, posicao]);

  const metade = largura / OPCOES.length;
  const tracoStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: posicao.value * metade }],
  }));

  return (
    <Box
      accessibilityRole="tablist"
      onLayout={(e: LayoutChangeEvent) =>
        setLargura(e.nativeEvent.layout.width)
      }
    >
      <Box flexDirection="row">
        {OPCOES.map((opcao, indice) => (
          <Aba
            key={opcao}
            opcao={opcao}
            indice={indice}
            posicao={posicao}
            selecionada={tipo === opcao}
            disabled={disabled}
            onPress={() => onChange(opcao)}
          />
        ))}
      </Box>
      <Box height={theme.sizes.hairline} backgroundColor="lineInactive" />
      <Animated.View
        testID="login-tipo-traco"
        pointerEvents="none"
        style={[
          styles.traco,
          {
            width: metade,
            height: theme.sizes.tabIndicator,
            backgroundColor: theme.colors.primary,
          },
          tracoStyle,
        ]}
      />
    </Box>
  );
}

const styles = StyleSheet.create({
  aba: { flex: 1, alignItems: 'center' },
  traco: { position: 'absolute', left: 0, bottom: 0 },
});
