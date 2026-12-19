import type {
  AlunoPublico,
  ResponsavelPublico,
} from '../auth/data/responsaveis';
import { appStorage as storage } from '../../storage/appStorage';

// Guarda só o id do responsável e o RM do aluno (FR-011, constitution VI).
export const SELECTED_STUDENT_KEY = 'alunoSelecionado';

type StoredSelection = { responsavelId: number; rm: number };

function parse(raw: string): StoredSelection | null {
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value === 'object' && value !== null) {
      const v = value as Record<string, unknown>;
      if (Number.isInteger(v.responsavelId) && Number.isInteger(v.rm)) {
        return {
          responsavelId: v.responsavelId as number,
          rm: v.rm as number,
        };
      }
    }
  } catch {
    // valor malformado: tratado como lembrança inválida abaixo
  }
  return null;
}

export async function saveSelectedStudent(
  responsavelId: number,
  rm: number,
): Promise<void> {
  const selection: StoredSelection = { responsavelId, rm };
  await storage.setItem(SELECTED_STUDENT_KEY, JSON.stringify(selection));
}

export async function clearSelectedStudent(): Promise<void> {
  await storage.removeItem(SELECTED_STUDENT_KEY);
}

/** Nunca lança: lembrança inválida, de outro responsável ou de RM fora da lista é apagada. */
export async function restoreSelectedStudent(
  responsavel: ResponsavelPublico,
): Promise<AlunoPublico | null> {
  try {
    const raw = await storage.getItem(SELECTED_STUDENT_KEY);
    if (raw === null) {
      return null;
    }
    const selection = parse(raw);
    const aluno =
      selection && selection.responsavelId === responsavel.id
        ? responsavel.alunos.find(a => a.rm === selection.rm)
        : undefined;
    if (!aluno) {
      await clearSelectedStudent();
      return null;
    }
    return aluno;
  } catch {
    return null;
  }
}
