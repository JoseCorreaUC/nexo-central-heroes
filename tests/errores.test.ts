import { describe, expect, it } from "vitest";
import { estadoDe, explicar } from "../apps/web/lib/errores";

const conStatus = (status: number, mensaje: string) => Object.assign(new Error(mensaje), { status });

describe("explicar errores de la API", () => {
  it.each([
    [401, "Tu sesión terminó. Ingresa de nuevo: Inicia sesión"],
    [403, "Acceso denegado: Rol insuficiente"],
    [404, "No encontrado: No existe"],
    [409, "Conflicto: Equipo con asignaciones"],
  ])("traduce el %i y conserva el mensaje de la API", (status, esperado) => {
    const mensaje = esperado.split(": ")[1];
    expect(explicar(conStatus(status, mensaje))).toBe(esperado);
  });

  it("un fallo de red no tiene status y se explica aparte", () => {
    expect(estadoDe(new TypeError("fetch failed"))).toBeUndefined();
    expect(explicar(new TypeError("fetch failed"))).toContain("No hay conexión");
  });
});
