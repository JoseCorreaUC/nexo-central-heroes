"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { estadoDe, explicar } from "../lib/errores";
import type { Sesion } from "../lib/tipos";

type ValorSesion = {
  sesion: Sesion | null;
  aviso: string;
  guardarSesion: (sesion: Sesion) => void;
  limpiarSesion: () => void;
  /** Devuelve el texto del error y, si es 401, cierra la sesión local. */
  tratarError: (error: unknown) => string;
};

const SesionContext = createContext<ValorSesion | null>(null);

// El token se conserva solo en memoria: nada de localStorage ni cookies
export function SesionProveedor({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null>(null);
  const [aviso, setAviso] = useState("");

  const guardarSesion = useCallback((nueva: Sesion) => {
    setAviso("");
    setSesion(nueva);
  }, []);
  const limpiarSesion = useCallback(() => setSesion(null), []);
  const tratarError = useCallback((error: unknown) => {
    const texto = explicar(error);
    if (estadoDe(error) === 401) {
      setSesion(null);
      setAviso(texto);
    }
    return texto;
  }, []);

  const valor = useMemo(
    () => ({ sesion, aviso, guardarSesion, limpiarSesion, tratarError }),
    [sesion, aviso, guardarSesion, limpiarSesion, tratarError],
  );
  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  const valor = useContext(SesionContext);
  if (!valor) throw new Error("useSesion se usa dentro de <SesionProveedor>.");
  return valor;
}
