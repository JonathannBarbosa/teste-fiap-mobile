import React, { useEffect } from 'react';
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
import type { ResultadoDisciplina } from '../auth/data/responsaveis';
import { formatFaltas, formatNota, rotuloDisciplina } from './format';

const FADE_MS = 200;
const CHEVRON_MS = 200;

const chevron = require('../../assets/images/chevron-down.png');

type Props = {
  trimestre: number;
  indice: number;
  disciplina: ResultadoDisciplina;
  aberta: boolean;
  onToggle: () => void;
};

/** Disciplina com nota e faltas (FR-005 a FR-007; research R1, R6). */
export default function SubjectRow({
  trimestre,
  indice,
  disciplina,
  aberta,
  onToggle,
}: Props) {
  const { colors, sizes } = useTheme<Theme>();
  const giro = useSharedValue(aberta ? 180 : 0);

  useEffect(() => {
    giro.value = withTiming(aberta ? 180 : 0, {
      duration: CHEVRON_MS,
      reduceMotion: ReduceMotion.System,
    });
  }, [aberta, giro]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${giro.value}deg` }],
  }));

  const id = `${trimestre}-${indice}`;
  const nome = disciplina.nome.toUpperCase();

  return (
    <Box>
      <Pressable
        testID={`boletim-subject-${id}`}
        accessibilityRole="button"
        // Nome, nota e faltas numa leitura só, mesmo fechada (009 FR-011).
        accessibilityLabel={rotuloDisciplina(
          disciplina.nome,
          disciplina.nota,
          disciplina.faltas,
        )}
        accessibilityHint={
          aberta ? 'Fecha nota e faltas' : 'Mostra nota e faltas'
        }
        accessibilityState={{ expanded: aberta }}
        onPress={onToggle}
      >
        <Box
          minHeight={sizes.subjectRowHeight}
          paddingLeft="subjectInset"
          paddingRight="cardInset"
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Text variant="subjectName">{nome}</Text>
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
      {aberta ? (
        <Animated.View
          // Já lidos no rótulo da linha: o leitor de tela não repete (009 FR-011).
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          entering={FadeIn.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
          exiting={FadeOut.duration(FADE_MS).reduceMotion(ReduceMotion.System)}
        >
          {/* Figma: "Nota:" fica 10 abaixo do nome (a linha de 37 deixa 11), daí o -1. */}
          <Box
            paddingLeft="subjectInset"
            paddingBottom="gradeBottom"
            style={styles.grades}
          >
            <Box flexDirection="row" testID={`boletim-grade-${id}`}>
              <Text variant="grade">Nota:</Text>
              <Text variant="grade" marginLeft="gradeValueGap">
                {formatNota(disciplina.nota)}
              </Text>
            </Box>
            <Box
              flexDirection="row"
              marginTop="gradeLineGap"
              testID={`boletim-absences-${id}`}
            >
              <Text variant="grade">{'Faltas: '}</Text>
              <Text variant="grade" marginLeft="gradeValueGap">
                {formatFaltas(disciplina.faltas)}
              </Text>
            </Box>
          </Box>
        </Animated.View>
      ) : null}
    </Box>
  );
}

const styles = StyleSheet.create({
  grades: { marginTop: -1 },
});
