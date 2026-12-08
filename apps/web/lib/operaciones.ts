import type { Asignacion, EntradaAsignacion, EntradaEquipo, Equipo } from "./tipos";

let API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
try {
  API = process.env.NEXT_PUBLIC_NEXO_API ?? API;
} catch {
  // el comprobador del taller ejecuta el archivo sin "process"
}

async function pedir<T>(token: string, ruta: string, method = "GET", datos?: unknown): Promise<T> {
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (datos !== undefined) headers["Content-Type"] = "application/json";
  const respuesta = await fetch(`${API}${ruta}`, {
    method,
    headers,
    body: datos === undefined ? undefined : JSON.stringify(datos),
  });
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => null);
    throw Object.assign(new Error(cuerpo?.error?.mensaje ?? `Error HTTP ${respuesta.status}`), {
      status: respuesta.status,
    });
  }
  // 204 no tiene cuerpo: no se llama a json()
  if (respuesta.status === 204) return undefined as T;
  return (await respuesta.json()) as T;
}

export const listarEquipos = (token: string) => pedir<Equipo[]>(token, "/equipos");
export const obtenerEquipo = (token: string, id: number) => pedir<Equipo>(token, `/equipos/${id}`);
export const crearEquipo = (token: string, datos: EntradaEquipo) => pedir<Equipo>(token, "/equipos", "POST", datos);
export const reemplazarEquipo = (token: string, id: number, datos: EntradaEquipo) =>
  pedir<Equipo>(token, `/equipos/${id}`, "PUT", datos);
export const actualizarEquipo = (token: string, id: number, cambios: Partial<EntradaEquipo>) =>
  pedir<Equipo>(token, `/equipos/${id}`, "PATCH", cambios);
export const eliminarEquipo = (token: string, id: number) => pedir<void>(token, `/equipos/${id}`, "DELETE");

export const listarAsignaciones = (token: string) => pedir<Asignacion[]>(token, "/asignaciones");
export const obtenerAsignacion = (token: string, id: number) => pedir<Asignacion>(token, `/asignaciones/${id}`);
export const crearAsignacion = (token: string, datos: EntradaAsignacion) =>
  pedir<Asignacion>(token, "/asignaciones", "POST", datos);
export const reemplazarAsignacion = (token: string, id: number, datos: EntradaAsignacion) =>
  pedir<Asignacion>(token, `/asignaciones/${id}`, "PUT", datos);
export const actualizarAsignacion = (token: string, id: number, cambios: Partial<EntradaAsignacion>) =>
  pedir<Asignacion>(token, `/asignaciones/${id}`, "PATCH", cambios);
export const eliminarAsignacion = (token: string, id: number) => pedir<void>(token, `/asignaciones/${id}`, "DELETE");
