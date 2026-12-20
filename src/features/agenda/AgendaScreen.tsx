import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Box from '../../components/Box';
import EmptyMessage from '../../components/EmptyMessage';
import type { AlunoPublico } from '../auth/data/responsaveis';
import PageTitle from '../shell/PageTitle';
import { aulasDoDia, proximoDiaComAulas } from './dates';
import DaySelector from './DaySelector';
import EmptyDay from './EmptyDay';
import LessonList from './LessonList';

type Props = {
  aluno: AlunoPublico | null;
  /** Responsável sem alunos (specs/007-cenarios-de-erro FR-001). */
  semAlunos?: boolean;
  /** Dia efetivo calculado pela casca (specs/003-agenda/research.md R4). */
  dia: string | null;
  onChangeDia: (dia: string) => void;
};

/** Aba AGENDA: título, seletor de dia e aulas do dia ou estado sem aulas (003-agenda). */
export default function AgendaScreen({
  aluno,
  semAlunos = false,
  dia,
  onChangeDia,
}: Props) {
  const aulas = aluno ? aulasDoDia(aluno.agenda, dia) : [];
  const [listaAberta, setListaAberta] = useState(false);
  const proximo = aluno ? proximoDiaComAulas(aluno.agenda, dia) : null;
  return (
    <Box flexGrow={1} paddingTop="titleTop">
      <PageTitle>AGENDA</PageTitle>
      {aluno && dia ? (
        <>
          <DaySelector
            dias={aluno.agenda.map(d => d.dia)}
            dia={dia}
            onChange={onChangeDia}
            aberto={listaAberta}
            onAbertoChange={setListaAberta}
          />
          {aulas.length > 0 ? (
            <LessonList key={`${aluno.rm}-${dia}`} aulas={aulas} />
          ) : (
            <EmptyDay
              key={`${aluno.rm}-${dia}`}
              onProximoDia={proximo ? () => onChangeDia(proximo) : undefined}
            />
          )}
        </>
      ) : aluno ? (
        // Aluno sem dias de agenda: estado sem aulas, sem seletor (007 FR-003).
        <EmptyDay key={`${aluno.rm}-vazia`} />
      ) : semAlunos ? (
        <EmptyMessage>Nenhum aluno vinculado a este responsável.</EmptyMessage>
      ) : null}
      {listaAberta ? (
        // Toque fora da lista de dias fecha a lista (009 FR-010); fica abaixo do seletor.
        <Pressable
          testID="agenda-day-backdrop"
          accessible={false}
          style={styles.fora}
          onPress={() => setListaAberta(false)}
        />
      ) : null}
    </Box>
  );
}

const styles = StyleSheet.create({
  fora: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    elevation: 1,
  },
});
