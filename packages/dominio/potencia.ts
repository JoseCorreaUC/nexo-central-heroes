export type Estadisticas = { fuerza: number; inteligencia: number; velocidad: number };
export type Media = (fuerza: number, inteligencia: number, velocidad: number) => number;

export const mediaJs: Media = (fuerza, inteligencia, velocidad) => (fuerza + inteligencia + velocidad) / 3;

/** Misma fórmula con cualquier motor: se redondea después de sumar las medias. */
export function potenciaEquipo(equipo: Estadisticas[], media: Media = mediaJs): number {
  return Math.round(equipo.reduce((total, h) => total + media(h.fuerza, h.inteligencia, h.velocidad), 0));
}

/** Carga potencia.wasm; si algo falla devuelve la versión JavaScript. */
export async function cargarMedia(url: string): Promise<{ media: Media; motor: "wasm" | "js" }> {
  try {
    const { instance } = await WebAssembly.instantiateStreaming(fetch(url));
    return { media: instance.exports.media as Media, motor: "wasm" };
  } catch {
    return { media: mediaJs, motor: "js" };
  }
}
