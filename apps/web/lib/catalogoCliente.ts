import { validarHeroes } from "../../../packages/dominio/esquemas";
import { crearCacheCatalogo } from "./cacheCatalogo";
import { obtenerHeroes } from "./servicios";
import type { Heroe } from "./tipos";

async function cargarTodasLasPaginas(): Promise<Heroe[]> {
  const heroes: Heroe[] = [];
  for (let pagina = 1; ; pagina++) {
    const { results, next } = await obtenerHeroes(pagina);
    heroes.push(...validarHeroes(results));
    if (next === null) return heroes;
  }
}

// Caché solo del catálogo público; los datos privados nunca se guardan aquí
export const cacheHeroes = crearCacheCatalogo(cargarTodasLasPaginas);
