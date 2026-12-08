import { validarHeroes, validarMisiones } from "../../../packages/dominio/esquemas";
import { cargarCatalogoServidor } from "./catalogoServidor";
import { API_NEXO } from "./config";

/** Carga el catálogo en el servidor y valida la respuesta externa antes de usarla. */
export async function cargarCatalogo() {
  const datos = (await cargarCatalogoServidor(API_NEXO)) as { heroes?: unknown; misiones?: unknown };
  return { heroes: validarHeroes(datos.heroes), misiones: validarMisiones(datos.misiones) };
}
