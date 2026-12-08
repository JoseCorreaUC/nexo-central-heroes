"use client";

import { useEffect, useRef, useState } from "react";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import type { Mision } from "../../../packages/dominio/tipos";
import { consultarMision, type MisionDetalle } from "../lib/consultas";
import { explicar } from "../lib/errores";

/** Diálogo nativo: atrapa el foco, cierra con Escape y devuelve el foco al botón. */
export function Briefing({ mision }: { mision: Mision }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [intento, setIntento] = useState(0);
  const [detalle, setDetalle] = useState<EstadoCarga<MisionDetalle>>({ fase: "cargando" });

  useEffect(() => {
    let activo = true;
    consultarMision(mision.id).then(
      (datos) => activo && setDetalle({ fase: "listo", datos }),
      (error: unknown) => activo && setDetalle({ fase: "error", mensaje: explicar(error) }),
    );
    return () => {
      activo = false;
    };
  }, [mision.id, intento]);

  const reintentar = () => {
    setDetalle({ fase: "cargando" });
    setIntento((n) => n + 1);
  };

  return (
    <>
      <button type="button" className="boton-secundario" onClick={() => dialogo.current?.showModal()}>
        Ver briefing
      </button>
      <dialog ref={dialogo} className="dialogo" aria-labelledby="titulo-briefing">
        <h2 id="titulo-briefing">{mision.nombre}</h2>
        <p>{mision.descripcion}</p>
        <p>
          Presupuesto {mision.presupuesto} · Potencia objetivo {mision.objetivo} · Roles:{" "}
          {mision.rolesRequeridos.join(", ")}
        </p>
        {detalle.fase === "cargando" && <p role="status">Consultando lugar y héroes…</p>}
        {detalle.fase === "error" && (
          <div role="alert">
            <p className="error">{detalle.mensaje}</p>
            <button type="button" className="boton-secundario" onClick={reintentar}>
              Reintentar
            </button>
          </div>
        )}
        {detalle.fase === "listo" && (
          <>
            <p>Lugar: {detalle.datos.lugar.nombre}</p>
            <p>Héroes con los roles requeridos: {detalle.datos.heroes.map((h) => h.nombre).join(", ")}</p>
          </>
        )}
        <p className="nota">Potencia = redondear la suma de (fuerza + inteligencia + velocidad) / 3.</p>
        <form method="dialog">
          <button className="boton-primario">Cerrar</button>
        </form>
      </dialog>
    </>
  );
}
