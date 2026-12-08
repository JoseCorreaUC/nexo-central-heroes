import type { Heroe } from "./tipos";

export function reclutar(equipo: Heroe[], heroe: Heroe): Heroe[] {
  const repetido = equipo.some((integrante) => integrante.id === heroe.id);
  if (repetido || equipo.length >= 4) return equipo;
  return [...equipo, heroe];
}

export function sumarCreditos(...costes: number[]): number {
  return costes.reduce((total, coste) => total + coste, 0);
}
