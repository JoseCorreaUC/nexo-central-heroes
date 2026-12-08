import { describe, expect, it } from "vitest";
import { equipoReducer, type Accion } from "../packages/dominio/equipoReducer";
import { reclutar } from "../packages/dominio/reclutar";
import { resumirEquipo } from "../packages/dominio/resumir";
import type { Heroe } from "../packages/dominio/tipos";
import { probarReducer } from "./equipo.contrato";

const heroe = (id: number): Heroe => ({
  id,
  nombre: `H${id}`,
  rol: "Control",
  coste: 30,
  fuerza: 70,
  inteligencia: 70,
  velocidad: 71,
});

describe("reglas del equipo", () => {
  it("equipoReducer cumple el contrato", () => {
    expect(probarReducer((estado, accion) => equipoReducer(estado, accion as Accion))).toBe(true);
  });

  it("detecta un reducer que muta el estado", () => {
    const mutador = (estado: number[], accion: { tipo: string; id?: number }) => {
      if (accion.tipo === "añadir") estado.push(accion.id!);
      return estado;
    };
    expect(probarReducer(mutador)).toBe(false);
  });

  it("reclutar no muta el array recibido", () => {
    const equipo = Object.freeze([heroe(1)]) as Heroe[];
    expect(reclutar(equipo, heroe(2))).toHaveLength(2);
    expect(equipo).toHaveLength(1);
  });

  it("suma coste, potencia redondeada al final y roles sin repetir", () => {
    expect(resumirEquipo([heroe(1), heroe(2), heroe(3)])).toEqual({ coste: 90, potencia: 211, roles: ["Control"] });
  });
});
