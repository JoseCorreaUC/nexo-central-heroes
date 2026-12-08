import { z } from "zod";
import type { Heroe, Mision } from "./tipos";

const entero = z.number().int().nonnegative();

const arteSchema = z.object({
  retrato: z.string(),
  cuerpoCompleto: z.string().optional(),
  columna: entero,
  fila: entero,
  columnas: entero,
  filas: entero,
});

export const heroeSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string(),
  rol: z.string(),
  coste: entero,
  fuerza: entero,
  inteligencia: entero,
  velocidad: entero,
  arte: arteSchema.optional(),
  poder: z.string().optional(),
  descripcion: z.string().optional(),
});

export const misionSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string(),
  presupuesto: entero,
  objetivo: entero,
  rolesRequeridos: z.array(z.string()),
  lugarId: entero.optional(),
  riesgo: z.string().optional(),
  descripcion: z.string().optional(),
});

/** Valida en ejecución la respuesta externa: lanza si un campo no cumple. */
export function validarHeroes(valor: unknown): Heroe[] {
  return z.array(heroeSchema).parse(valor);
}

export function validarMisiones(valor: unknown): Mision[] {
  return z.array(misionSchema).parse(valor);
}
