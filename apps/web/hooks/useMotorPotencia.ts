"use client";

import { useEffect, useState } from "react";
import { cargarMedia, mediaJs, type Media } from "../../../packages/dominio/potencia";

/** Usa potencia.wasm cuando carga; mientras tanto, o si falla, JavaScript. */
export function useMotorPotencia() {
  const [motor, setMotor] = useState<{ media: Media; motor: "wasm" | "js" }>({ media: mediaJs, motor: "js" });
  useEffect(() => {
    let activo = true;
    cargarMedia("/potencia.wasm").then((cargado) => {
      if (activo) setMotor(cargado);
    });
    return () => {
      activo = false;
    };
  }, []);
  return motor;
}
