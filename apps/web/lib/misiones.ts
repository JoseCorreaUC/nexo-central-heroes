import { z } from "zod";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { API_NEXO } from "./config";
import type { Pagina } from "./tipos";

export const ROLES = ["Vanguardia", "Control", "Soporte"] as const;
export type Lugar = { id: number; nombre: string };

export const misionNuevaSchema = z.object({
  nombre: z.string().trim().min(3, "Mínimo 3 caracteres").max(60, "Máximo 60 caracteres"),
  lugarId: z.coerce.number().int().positive("Elige un lugar"),
  presupuesto: z.coerce.number().int().min(1, "De 1 a 1000").max(1000, "De 1 a 1000"),
  objetivo: z.coerce.number().int().min(1, "De 1 a 400").max(400, "De 1 a 400"),
  rolesRequeridos: z.array(z.enum(ROLES)).min(1, "Elige al menos un rol"),
});

/** Recorre las páginas de lugares; la señal permite cancelar la petición. */
export async function cargarLugares(signal: AbortSignal): Promise<Lugar[]> {
  const lugares: Lugar[] = [];
  for (let pagina = 1; ; pagina++) {
    const { results, next } = await cargarJSON<Pagina<Lugar>>(`${API_NEXO}/lugares?pagina=${pagina}`, signal);
    lugares.push(...results);
    if (next === null) return lugares;
  }
}

export async function publicarMision(token: string, datos: z.output<typeof misionNuevaSchema>) {
  const respuesta = await fetch(`${API_NEXO}/misiones`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(datos),
  });
  const cuerpo = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw Object.assign(new Error(cuerpo?.error?.mensaje ?? `Error HTTP ${respuesta.status}`), {
      status: respuesta.status,
    });
  }
  return cuerpo as { id: number; nombre: string };
}
