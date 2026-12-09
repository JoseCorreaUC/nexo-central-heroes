import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { crearCacheCatalogo } from "../apps/web/lib/cacheCatalogo";
import { normalizarIds } from "../packages/dominio/normalizarIds";
import { mediaJs, potenciaEquipo, type Media } from "../packages/dominio/potencia";
import { problemasDeMision } from "../packages/dominio/reglas";
import { revisarEntrega } from "../packages/dominio/revisarEntrega";

describe("normalizarIds", () => {
  it("no convierte tipos, descarta inválidos y duplicados sin mutar", () => {
    const entrada = [2, "2", 0, -3, 1.5, true, 2, 9];
    expect(normalizarIds(entrada)).toEqual([2, 9]);
    expect(entrada).toHaveLength(8);
    expect(normalizarIds("2")).toEqual([]);
  });
});

describe("caché del catálogo", () => {
  it("comparte la petición pendiente y recarga tras invalidar", async () => {
    const cargar = vi.fn(async () => 1);
    const cache = crearCacheCatalogo(cargar);
    await Promise.all([cache.obtener(), cache.obtener()]);
    expect(cargar).toHaveBeenCalledTimes(1);
    cache.invalidar();
    await cache.obtener();
    expect(cargar).toHaveBeenCalledTimes(2);
  });

  it("no guarda un fallo", async () => {
    const cargar = vi.fn().mockRejectedValueOnce(new Error("red")).mockResolvedValue("ok");
    const cache = crearCacheCatalogo(cargar);
    await expect(cache.obtener()).rejects.toThrow("red");
    await expect(cache.obtener()).resolves.toBe("ok");
  });
});

describe("potencia en WASM y JavaScript", () => {
  it("dan el mismo resultado", async () => {
    const binario = readFileSync("labs/vite/public/potencia.wasm");
    const { instance } = await WebAssembly.instantiate(binario);
    const media = instance.exports.media as Media;
    for (const [f, i, v] of [
      [60, 61, 61],
      [0, 0, 0],
      [45, 50, 40],
    ]) {
      expect(media(f, i, v)).toBeCloseTo(mediaJs(f, i, v), 10);
    }
    const equipo = [
      { fuerza: 60, inteligencia: 61, velocidad: 61 },
      { fuerza: 60, inteligencia: 61, velocidad: 61 },
    ];
    expect(potenciaEquipo(equipo, media)).toBe(potenciaEquipo(equipo));
    expect(potenciaEquipo(equipo)).toBe(121);
  });
});

describe("reglas de misión y entrega", () => {
  const mision = { id: 1, nombre: "M", presupuesto: 40, objetivo: 100, rolesRequeridos: ["Control", "Soporte"] };
  const heroe = { id: 1, nombre: "A", rol: "Control", coste: 30, fuerza: 40, inteligencia: 40, velocidad: 40 };

  it("explica cada requisito incumplido", () => {
    expect(problemasDeMision([heroe, { ...heroe, id: 2 }], mision)).toEqual([
      "El coste 60 supera el presupuesto 40.",
      "La potencia 80 no alcanza el objetivo 100.",
      "Faltan roles: Soporte.",
    ]);
  });

  it("marca pasos ausentes o duplicados", () => {
    const todas = Array.from({ length: 29 }, (_, i) => ({ paso: i + 1, ruta: "r", simbolo: "s", prueba: "p" }));
    expect(revisarEntrega(todas)).toEqual({ lista: true, faltantes: [] });
    expect(revisarEntrega([...todas, todas[18]]).faltantes).toEqual([19]);
  });
});

describe("petición cancelada", () => {
  it("cargarJSON rechaza con AbortError cuando se aborta la señal", async () => {
    const { cargarJSON } = await import("../packages/dominio/cargar");
    // fetch simulado que respeta la señal, como el real
    vi.stubGlobal(
      "fetch",
      (_url: string, { signal }: { signal: AbortSignal }) =>
        new Promise((_ok, fallo) => signal.addEventListener("abort", () => fallo(signal.reason))),
    );
    const controlador = new AbortController();
    const pendiente = cargarJSON("/lento", controlador.signal);
    controlador.abort(new DOMException("cancelada", "AbortError"));
    await expect(pendiente).rejects.toMatchObject({ name: "AbortError" });
    vi.unstubAllGlobals();
  });
});
