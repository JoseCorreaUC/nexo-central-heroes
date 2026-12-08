// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EstadoCatalogo } from "../labs/vite/src/EstadoCatalogo";

const base = { heroes: [], onReintentar: () => {}, onSeleccionar: () => {} };
afterEach(cleanup);

describe("EstadoCatalogo", () => {
  it("anuncia la carga", () => {
    render(<EstadoCatalogo {...base} estado="cargando" />);
    expect(screen.getByRole("status").textContent).toContain("Buscando héroes");
  });

  it("muestra el error y permite reintentar", () => {
    const onReintentar = vi.fn();
    render(<EstadoCatalogo {...base} estado="error" error="Sin red" onReintentar={onReintentar} />);
    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(screen.getByRole("alert").textContent).toContain("Sin red");
    expect(onReintentar).toHaveBeenCalledOnce();
  });
});
