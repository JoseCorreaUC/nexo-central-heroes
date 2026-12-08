import type { EntradaEquipo, Equipo, Heroe, Pagina } from "./tipos";

let API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
try {
  API = process.env.NEXT_PUBLIC_NEXO_API ?? API;
} catch {
  // el comprobador del taller ejecuta el archivo sin "process"
}

// Un fallo de red rechaza solo (fetch); un HTTP fallido añade status y el mensaje de la API
async function pedir<T>(ruta: string, opciones?: RequestInit): Promise<T> {
  const respuesta = await fetch(`${API}${ruta}`, opciones);
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => null);
    throw Object.assign(new Error(cuerpo?.error?.mensaje ?? `Error HTTP ${respuesta.status}`), {
      status: respuesta.status,
    });
  }
  return (await respuesta.json()) as T;
}

export function obtenerHeroes(pagina: number): Promise<Pagina<Heroe>> {
  return pedir(`/heroes?pagina=${pagina}`);
}

export function obtenerHeroe(id: number): Promise<Heroe> {
  return pedir(`/heroes/${id}`);
}

export function crearEquipo(token: string, datos: EntradaEquipo): Promise<Equipo> {
  return pedir("/equipos", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(datos),
  });
}
