/** Unión discriminada: solo en "listo" existen los datos. */
export type EstadoCarga<T> =
  | { fase: "cargando" }
  | { fase: "error"; mensaje: string }
  | { fase: "listo"; datos: T };

export function mensajeDeError(error: unknown): string {
  return error instanceof Error ? error.message : "Error desconocido";
}
