import { appStorage } from '../../../storage/appStorage';
import type { TipoLogin } from '../data/dataSource';

/** Último tipo de login usado no modo firebase (009 FR-018). Guarda só "cpf" ou "email". */
export const LOGIN_TYPE_KEY = 'tipoLogin';

export async function saveLoginType(tipo: TipoLogin): Promise<void> {
  try {
    await appStorage.setItem(LOGIN_TYPE_KEY, tipo);
  } catch {
    // Preferência: sem gravar, o login abre em CPF, como no Figma.
  }
}

export async function readLoginType(): Promise<TipoLogin | null> {
  try {
    const valor = await appStorage.getItem(LOGIN_TYPE_KEY);
    return valor === 'cpf' || valor === 'email' ? valor : null;
  } catch {
    return null;
  }
}
