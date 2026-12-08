"use client";

import { useEffect, useRef } from "react";

type Props = { mensaje: string; onConfirmar: () => void; onCancelar: () => void };

export function DialogoConfirmar({ mensaje, onConfirmar, onCancelar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const actual = dialogo.current;
    if (actual && !actual.open) actual.showModal();
  }, []);
  return (
    <dialog ref={dialogo} className="dialogo" onCancel={onCancelar} aria-label="Confirmar">
      <p>{mensaje}</p>
      <div className="acciones">
        <button type="button" className="boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="button" className="boton-primario" onClick={onConfirmar}>
          Sí, eliminar
        </button>
      </div>
    </dialog>
  );
}
