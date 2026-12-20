import React from 'react';
import Box from '../../components/Box';
import EmptyMessage from '../../components/EmptyMessage';
import type { AlunoPublico } from '../auth/data/responsaveis';
import PageTitle from '../shell/PageTitle';
import { anosDoAluno } from './format';
import type { BoletimEfetivo, OrdemDisciplinas } from './format';
import TrimesterCard from './TrimesterCard';
import YearSelector from './YearSelector';

type Props = {
  aluno: AlunoPublico | null;
  /** Responsável sem alunos (specs/007-cenarios-de-erro FR-001). */
  semAlunos?: boolean;
  /** Estado efetivo calculado pela casca (specs/004-boletim/research.md R4). */
  estado: BoletimEfetivo | null;
  onChangeAno: (ano: string) => void;
  onToggle: (chave: string) => void;
  onSetAbertos: (abertos: string[]) => void;
  /** Ordem por trimestre, chave `rm-ano-trimestre`; só enquanto o app está aberto (009 FR-020). */
  ordens?: Record<string, OrdemDisciplinas>;
  onOrdenar?: (chave: string, ordem: OrdemDisciplinas) => void;
};

/** Aba BOLETIM: título, seletor de ano e trimestres (004-boletim). */
export default function BoletimScreen({
  aluno,
  semAlunos = false,
  estado,
  onChangeAno,
  onToggle,
  onSetAbertos,
  ordens = {},
  onOrdenar,
}: Props) {
  const anos = aluno ? anosDoAluno(aluno) : [];
  const atual = estado ? anos.find(b => b.ano === estado.ano) : undefined;
  return (
    <Box flexGrow={1} paddingTop="titleTop">
      <PageTitle>BOLETIM</PageTitle>
      {aluno && estado && atual ? (
        <>
          <YearSelector anos={anos} ano={atual.ano} onChange={onChangeAno} />
          {atual.trimestres.map(t => (
            <TrimesterCard
              key={`${aluno.rm}-${atual.ano}-${t.trimestre}`}
              trimestre={t}
              abertos={estado.abertos}
              onToggle={onToggle}
              onSetAbertos={onSetAbertos}
              ordem={ordens[`${aluno.rm}-${atual.ano}-${t.trimestre}`]}
              onOrdenar={ordem =>
                onOrdenar?.(`${aluno.rm}-${atual.ano}-${t.trimestre}`, ordem)
              }
            />
          ))}
        </>
      ) : aluno ? (
        <EmptyMessage>Boletim indisponível.</EmptyMessage>
      ) : semAlunos ? (
        <EmptyMessage>Nenhum aluno vinculado a este responsável.</EmptyMessage>
      ) : null}
    </Box>
  );
}
