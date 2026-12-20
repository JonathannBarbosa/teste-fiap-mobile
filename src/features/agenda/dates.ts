import type { AlunoPublico, Aula, DiaAgenda } from '../auth/data/responsaveis';

// Formatação própria, sem Intl, para o mesmo resultado em iOS e Android
// (specs/003-agenda/research.md R3).
const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

const DIAS_DA_SEMANA = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
];

/** Dia escolhido guardado na casca: vale só para o aluno do `rm` (FR-008, FR-012). */
export type DiaEscolhido = { rm: number; dia: string } | null;

/** `2025-03-16` → "16 de março, domingo" (FR-004, SC-003). */
export function formatDia(dia: string): string {
  const [ano, mes, diaDoMes] = dia.split('-').map(Number);
  const semana = new Date(Date.UTC(ano, mes - 1, diaDoMes)).getUTCDay();
  return `${diaDoMes} de ${MESES[mes - 1]}, ${DIAS_DA_SEMANA[semana]}`;
}

export function diaInicial(agenda: DiaAgenda[]): string | null {
  return agenda[0]?.dia ?? null;
}

/** Próximo dia, depois de `dia`, que tem aulas; null se não houver (009 FR-021). */
export function proximoDiaComAulas(
  agenda: DiaAgenda[],
  dia: string | null,
): string | null {
  const i = agenda.findIndex(d => d.dia === dia);
  return agenda.slice(i + 1).find(d => d.aulas.length > 0)?.dia ?? null;
}

export function aulasDoDia(agenda: DiaAgenda[], dia: string | null): Aula[] {
  return agenda.find(d => d.dia === dia)?.aulas ?? [];
}

/** Dia mostrado: o escolhido, se for do mesmo aluno e existir; senão o dia inicial. */
export function diaEfetivo(
  escolhido: DiaEscolhido,
  aluno: AlunoPublico | null,
): string | null {
  if (!aluno) {
    return null;
  }
  if (
    escolhido &&
    escolhido.rm === aluno.rm &&
    aluno.agenda.some(d => d.dia === escolhido.dia)
  ) {
    return escolhido.dia;
  }
  return diaInicial(aluno.agenda);
}

/** "07:15 - 08:00" → "07:15 às 08:00", para o leitor de tela não ler o hífen (009 FR-016). */
export function horarioFalado(horario: string): string {
  return horario.replace(/\s*-\s*/, ' às ');
}

/** "6 aulas, das 07:15 às 12:15": resumo do dia para o leitor de tela (009 FR-016). */
export function resumoDoDia(aulas: Aula[]): string {
  const quantidade = `${aulas.length} ${aulas.length === 1 ? 'aula' : 'aulas'}`;
  const inicio = aulas[0]?.horario.split('-')[0]?.trim();
  const fim = aulas[aulas.length - 1]?.horario.split('-')[1]?.trim();
  return inicio && fim ? `${quantidade}, das ${inicio} às ${fim}` : quantidade;
}
