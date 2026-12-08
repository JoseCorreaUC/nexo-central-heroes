import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z.string().trim().min(3, "Mínimo 3 caracteres").max(60, "Máximo 60 caracteres"),
  integrantes: z
    .array(z.number().int().positive())
    .min(2, "Elige al menos 2 héroes")
    .max(4, "Máximo 4 héroes")
    .refine((ids) => new Set(ids).size === ids.length, "No repitas héroes"),
});

export function leerFormulario(form: FormData) {
  return equipoSchema.safeParse({
    nombre: String(form.get("nombre") ?? ""),
    integrantes: form.getAll("integrantes").map(Number),
  });
}
