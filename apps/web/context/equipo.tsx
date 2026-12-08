"use client";

import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react";
import { equipoReducer, type Accion } from "../../../packages/dominio/equipoReducer";

type ValorEquipo = { ids: number[]; despachar: Dispatch<Accion> };

const EquipoContext = createContext<ValorEquipo | null>(null);

// El Context guarda solo los IDs; los datos de cada héroe vienen del catálogo
export function EquipoProveedor({ children }: { children: ReactNode }) {
  const [ids, despachar] = useReducer(equipoReducer, []);
  const valor = useMemo(() => ({ ids, despachar }), [ids]);
  return <EquipoContext.Provider value={valor}>{children}</EquipoContext.Provider>;
}

export function useEquipo() {
  const valor = useContext(EquipoContext);
  if (!valor) throw new Error("useEquipo se usa dentro de <EquipoProveedor>.");
  return valor;
}
