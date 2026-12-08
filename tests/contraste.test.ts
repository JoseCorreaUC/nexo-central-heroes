import { describe, expect, it } from "vitest";
import { contraste, cumpleAA } from "../packages/estilos/contraste";

describe("contraste de la paleta NEXO", () => {
  it.each([
    ["texto sobre superficie", "#eef1e8", "#142426"],
    ["texto suave sobre superficie", "#c0d0c6", "#142426"],
    ["texto tenue sobre superficie", "#a4b5b3", "#142426"],
    ["acento sobre fondo", "#c9ee85", "#0c181a"],
    ["texto sobre acento lima", "#142320", "#c9ee85"],
    ["texto sobre acento oro", "#142320", "#dfc48a"],
  ])("%s cumple AA", (_, texto, fondo) => {
    expect(cumpleAA(texto, fondo)).toBe(true);
  });

  it("coincide con los valores de WCAG", () => {
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#c9ee85", "#0c181a")).toBe(13.82);
    expect(contraste("#304243", "#0c181a")).toBe(1.71);
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
  });
});
