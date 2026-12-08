import type { Equipo } from "./tipos";

const esEnteroPositivo = (v: unknown) => Number.isInteger(v) && (v as number) > 0;
const esCantidad = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v >= 0;

export function esEquipo(valor: unknown): valor is Equipo {
  if (typeof valor !== "object" || valor === null) return false;
  const e = valor as Record<string, unknown>;
  return (
    esEnteroPositivo(e.id) &&
    esEnteroPositivo(e.usuarioId) &&
    typeof e.nombre === "string" &&
    Array.isArray(e.integrantes) &&
    e.integrantes.every(esEnteroPositivo) &&
    esCantidad(e.coste) &&
    esCantidad(e.potencia) &&
    Array.isArray(e.roles) &&
    e.roles.every((rol) => typeof rol === "string")
  );
}

export function interpretarEquipo(valor: unknown) {
  return esEquipo(valor)
    ? ({ ok: true, equipo: valor } as const)
    : ({ ok: false, error: "Respuesta inválida" } as const);
}
