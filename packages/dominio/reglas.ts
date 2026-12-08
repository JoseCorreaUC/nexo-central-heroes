import { resumirEquipo } from "./resumir";
import type { Heroe, Mision } from "./tipos";

/** Reglas de la misión validadas en el cliente. La API vuelve a comprobarlas. */
export function problemasDeMision(equipo: Heroe[], mision: Mision): string[] {
  const { coste, potencia, roles } = resumirEquipo(equipo);
  const problemas: string[] = [];
  if (equipo.length < 2 || equipo.length > 4) problemas.push("El equipo necesita de 2 a 4 héroes.");
  if (new Set(equipo.map((h) => h.id)).size !== equipo.length) problemas.push("No puede haber héroes repetidos.");
  if (coste > mision.presupuesto) problemas.push(`El coste ${coste} supera el presupuesto ${mision.presupuesto}.`);
  if (potencia < mision.objetivo) problemas.push(`La potencia ${potencia} no alcanza el objetivo ${mision.objetivo}.`);
  const faltan = mision.rolesRequeridos.filter((rol) => !roles.includes(rol));
  if (faltan.length > 0) problemas.push(`Faltan roles: ${faltan.join(", ")}.`);
  return problemas;
}
