import React, { useCallback } from 'react';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { ResponsavelPublico } from '../auth/data/responsaveis';
import { useSelectedStudent } from '../student/SelectedStudentContext';
import HeaderActions from './HeaderActions';

// FR-010: o bloco do aluno entra com fade quando o aluno muda (≤ 400 ms, princípio IV).
const STUDENT_FADE_MS = 300;

type Props = {
  responsavel: ResponsavelPublico;
  onSignOut: () => void;
};

/** Cabeçalho do Figma (nó 3:247): ações, saudação e dados do aluno selecionado. */
export default function Header({ responsavel, onSignOut }: Props) {
  const { state } = useSelectedStudent();
  const aluno = state.status === 'ready' ? state.aluno : null;

  // Sem ação até a feature 005 trazer a tela de seleção de aluno (FR-009, specs/002-cabecalho-rodape/research.md R11).
  const onTrocarPerfil = useCallback(() => {}, []);

  return (
    <Box testID="shell-header" backgroundColor="background">
      <HeaderActions
        mostrarTrocarPerfil={responsavel.alunos.length > 1}
        onTrocarPerfil={onTrocarPerfil}
        onSair={onSignOut}
      />
      <Box marginTop="s" paddingHorizontal="s">
        <Text
          testID="header-greeting"
          variant="greeting"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {'Olá, '}
          <Text variant="greetingName">
            {responsavel.primeiroNome.toUpperCase()}
          </Text>
        </Text>
      </Box>
      {aluno ? (
        <Animated.View
          key={aluno.rm}
          entering={FadeIn.duration(STUDENT_FADE_MS).reduceMotion(
            ReduceMotion.System,
          )}
        >
          <Box marginTop="greetingToStudent" paddingHorizontal="s">
            <Text
              testID="header-student-name"
              variant="studentName"
              numberOfLines={1}
            >
              {aluno.primeiroNome.toUpperCase()}
            </Text>
            <Text
              testID="header-student-info"
              variant="studentInfo"
              marginTop="xs"
              numberOfLines={1}
            >
              {`${aluno.turma} - RM ${aluno.rm} - ${aluno.periodo}`}
            </Text>
          </Box>
        </Animated.View>
      ) : null}
    </Box>
  );
}
