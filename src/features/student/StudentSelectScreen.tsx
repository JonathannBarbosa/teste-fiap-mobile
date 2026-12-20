import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  ReduceMotion,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { AlunoPublico } from '../auth/data/responsaveis';
import type { Theme } from '../../theme/theme';
import { linhaAluno, nomeCompleto } from './format';

const closeIcon = require('../../assets/images/close.png');

// Animações (specs/005-selecionar-aluno/research.md R6).
const FADE_MS = 200;
const ENTRADA_MS = 300;
const ESCALONAMENTO_MS = 80;

type Props = {
  modo: 'apos-login' | 'trocar';
  alunos: AlunoPublico[];
  selecionadoRm: number | null;
  onEscolher: (aluno: AlunoPublico) => void;
  onFechar?: () => void;
};

/** Frame "Mudança de aluno" do Figma (contracts/student-select-ui.md). */
export default function StudentSelectScreen({
  modo,
  alunos,
  selecionadoRm,
  onEscolher,
  onFechar,
}: Props) {
  const { sizes, spacing, colors, textVariants } = useTheme<Theme>();
  const insets = useSafeAreaInsets();
  // Área de toque de 44 × 44 sem mudar o visual.
  const slop = (sizes.touchTarget - textVariants.closeLabel.lineHeight) / 2;
  const hitSlop = { top: slop, bottom: slop, left: slop, right: slop };

  return (
    <Animated.View
      testID="student-select"
      style={[styles.fill, { backgroundColor: colors.background }]}
      entering={FadeIn.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
      exiting={FadeOut.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
    >
      <Box flex={1} style={{ paddingTop: insets.top }}>
        <Animated.View
          entering={FadeInDown.duration(ENTRADA_MS).reduceMotion(
            ReduceMotion.System,
          )}
        >
          <Box paddingTop="selectTitleTop">
            <Text
              testID="student-select-title"
              variant="selectTitle"
              accessibilityRole="header"
            >
              {'Escolha o perfil\nque você quer visualizar'}
            </Text>
          </Box>
        </Animated.View>
        <Box marginTop="titleToCards" marginHorizontal="s">
          {alunos.map((aluno, i) => {
            const selecionado = aluno.rm === selecionadoRm;
            return (
              <Animated.View
                key={aluno.rm}
                entering={FadeInDown.duration(ENTRADA_MS)
                  .delay(ESCALONAMENTO_MS * (i + 1))
                  .reduceMotion(ReduceMotion.System)}
              >
                <Pressable
                  testID={`student-card-${aluno.rm}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selecionado }}
                  onPress={() => onEscolher(aluno)}
                >
                  <Box
                    marginTop={i === 0 ? 'none' : 's'}
                    minHeight={sizes.trimesterHeight}
                    paddingTop="s"
                    paddingBottom="s"
                    paddingHorizontal="cardTextInset"
                    backgroundColor="card"
                    borderRadius="card"
                    borderWidth={selecionado ? sizes.hairline : 0}
                    borderColor="primary"
                  >
                    {/* Figma: nome 16 abaixo do topo, linha do aluno 18 abaixo do nome. */}
                    <Text variant="cardName">{nomeCompleto(aluno)}</Text>
                    <Box marginTop="cardInfoGap">
                      <Text variant="selector">{linhaAluno(aluno)}</Text>
                    </Box>
                  </Box>
                </Pressable>
              </Animated.View>
            );
          })}
        </Box>
        {/* Por último: fica por cima do título, que começa no topo (paddingTop). */}
        {modo === 'trocar' ? (
          <Box
            position="absolute"
            right={spacing.closeInset}
            flexDirection="row"
            alignItems="center"
            style={{ top: insets.top + spacing.closeTop }}
          >
            <Pressable
              testID="student-select-close"
              accessibilityRole="button"
              accessibilityLabel="Fechar"
              hitSlop={hitSlop}
              onPress={onFechar}
              style={styles.row}
            >
              <Text variant="closeLabel">FECHAR</Text>
              <Image
                source={closeIcon}
                accessibilityIgnoresInvertColors
                style={{
                  width: sizes.closeIcon,
                  height: sizes.closeIcon,
                  marginLeft: spacing.closeIconGap,
                  tintColor: colors.primary,
                }}
              />
            </Pressable>
          </Box>
        ) : null}
      </Box>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
