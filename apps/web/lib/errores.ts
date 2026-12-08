export const estadoDe = (error: unknown): number | undefined => (error as { status?: number } | null)?.status;

const TEXTOS: Record<number, string> = {
  400: "Datos inválidos",
  401: "Tu sesión terminó. Ingresa de nuevo",
  403: "Acceso denegado",
  404: "No encontrado",
  409: "Conflicto",
  429: "Demasiadas peticiones, espera un momento",
};

/** Traduce el status y conserva el mensaje que envió la API. */
export function explicar(error: unknown): string {
  const status = estadoDe(error);
  if (status === undefined) {
    return error instanceof Error && error.message === "Respuesta inválida"
      ? error.message
      : "No hay conexión con la API. Inténtalo de nuevo.";
  }
  const detalle = error instanceof Error ? error.message : "";
  return `${TEXTOS[status] ?? `Error ${status}`}${detalle ? `: ${detalle}` : ""}`;
}
