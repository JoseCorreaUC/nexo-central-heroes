import type { Heroe } from "./tipos";

export function resumirEquipo(equipo: Heroe[]) {
  const coste = equipo.reduce((total, heroe) => total + heroe.coste, 0);
  const potencia = Math.round(
    equipo.reduce((total, { fuerza, inteligencia, velocidad }) => total + (fuerza + inteligencia + velocidad) / 3, 0),
  );
  const roles = [...new Set(equipo.map((heroe) => heroe.rol))];
  return { coste, potencia, roles };
}
