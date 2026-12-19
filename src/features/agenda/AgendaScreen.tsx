import React from 'react';
import Box from '../../components/Box';
import type { AlunoPublico } from '../auth/data/responsaveis';
import PageTitle from '../shell/PageTitle';
import { aulasDoDia } from './dates';
import DaySelector from './DaySelector';
import EmptyDay from './EmptyDay';
import LessonList from './LessonList';

type Props = {
  aluno: AlunoPublico | null;
  /** Dia efetivo calculado pela casca (specs/003-agenda/research.md R4). */
  dia: string | null;
  onChangeDia: (dia: string) => void;
};

/** Aba AGENDA: título, seletor de dia e aulas do dia ou estado sem aulas (003-agenda). */
export default function AgendaScreen({ aluno, dia, onChangeDia }: Props) {
  const aulas = aluno ? aulasDoDia(aluno.agenda, dia) : [];
  return (
    <Box flexGrow={1} paddingTop="titleTop">
      <PageTitle>AGENDA</PageTitle>
      {aluno && dia ? (
        <>
          <DaySelector
            dias={aluno.agenda.map(d => d.dia)}
            dia={dia}
            onChange={onChangeDia}
          />
          {aulas.length > 0 ? (
            <LessonList key={`${aluno.rm}-${dia}`} aulas={aulas} />
          ) : (
            <EmptyDay key={`${aluno.rm}-${dia}`} />
          )}
        </>
      ) : null}
    </Box>
  );
}
