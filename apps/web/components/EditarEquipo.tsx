"use client";

import { useState } from "react";
import { leerFormulario } from "../lib/formulario";
import type { EntradaEquipo, Equipo, Heroe } from "../lib/tipos";

type Props = {
  equipo: Equipo;
  heroes: Heroe[];
  onGuardar: (datos: EntradaEquipo) => void;
  onCancelar: () => void;
};

/** Formulario nativo con campos dinámicos: se lee con FormData y se valida con Zod. */
export function EditarEquipo({ equipo, heroes, onGuardar, onCancelar }: Props) {
  const [campos, setCampos] = useState(() => equipo.integrantes.map((id, clave) => ({ clave, id })));
  const [siguiente, setSiguiente] = useState(equipo.integrantes.length);
  const [errores, setErrores] = useState<{ nombre?: string; integrantes?: string }>({});

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const resultado = leerFormulario(new FormData(e.currentTarget));
        if (resultado.success) return onGuardar(resultado.data);
        const porCampo = resultado.error.issues.map((i) => [String(i.path[0]), i.message]);
        setErrores(Object.fromEntries(porCampo));
      }}
    >
      <label>
        Nombre del equipo
        <input name="nombre" defaultValue={equipo.nombre} aria-invalid={Boolean(errores.nombre)} />
      </label>
      {errores.nombre && (
        <p role="alert" className="error">
          {errores.nombre}
        </p>
      )}
      {campos.map((campo, i) => (
        <div key={campo.clave} className="fila-integrante">
          <label>
            Integrante {i + 1}
            <select name="integrantes" defaultValue={campo.id}>
              {heroes.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.nombre} · {h.rol} · {h.coste}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="boton-secundario"
            onClick={() => setCampos((c) => c.filter((x) => x.clave !== campo.clave))}
          >
            Quitar
          </button>
        </div>
      ))}
      {errores.integrantes && (
        <p role="alert" className="error">
          {errores.integrantes}
        </p>
      )}
      <div className="acciones">
        {campos.length < 4 && (
          <button
            type="button"
            className="boton-secundario"
            onClick={() => {
              setCampos((c) => [...c, { clave: siguiente, id: heroes[0].id }]);
              setSiguiente((n) => n + 1);
            }}
          >
            Añadir integrante
          </button>
        )}
        <button className="boton-primario">Guardar cambios</button>
        <button type="button" className="boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
