import { createContext, useContext } from 'react';

type Retangulo = { y: number; altura: number };

/** O que a casca precisa da view: medir a posição na janela. */
export type Medivel = {
  measureInWindow: (
    cb: (x: number, y: number, largura: number, altura: number) => void,
  ) => void;
};

/**
 * Quanto rolar para mostrar um bloco aberto (specs/009-melhorias FR-012): o necessário para o fim
 * do bloco caber na área visível, sem passar o topo do bloco do topo da área. 0 se já cabe.
 */
export function deslocamento(
  bloco: Retangulo,
  area: Retangulo,
  margem: number,
): number {
  const sobra = bloco.y + bloco.altura + margem - (area.y + area.altura);
  if (sobra <= 0) {
    return 0;
  }
  const limite = bloco.y - margem - area.y;
  return Math.max(0, Math.min(sobra, limite));
}

/** A casca rola o ScrollView até mostrar a view (009 FR-012). */
export const RevelarContext = createContext<(view: Medivel) => void>(() => {});

export function useRevelar() {
  return useContext(RevelarContext);
}
