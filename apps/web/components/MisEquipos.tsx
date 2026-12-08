"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import type { Mision } from "../../../packages/dominio/tipos";
import { useSesion } from "../context/sesion";
import {
  actualizarAsignacion,
  actualizarEquipo,
  crearAsignacion,
  eliminarAsignacion,
  eliminarEquipo,
  listarAsignaciones,
  listarEquipos,
  obtenerAsignacion,
  obtenerEquipo,
  reemplazarAsignacion,
  reemplazarEquipo,
} from "../lib/operaciones";
import { interpretarEquipo } from "../lib/respuestaEquipo";
import type { Asignacion, EntradaEquipo, Equipo, Heroe } from "../lib/tipos";
import { DialogoConfirmar } from "./DialogoConfirmar";
import { EditarEquipo } from "./EditarEquipo";

type Datos = { equipos: Equipo[]; asignaciones: Asignacion[] };

async function consultar(token: string): Promise<Datos> {
  const [equipos, asignaciones] = await Promise.all([listarEquipos(token), listarAsignaciones(token)]);
  return {
    equipos: equipos.map((valor) => {
      const resultado = interpretarEquipo(valor);
      if (!resultado.ok) throw new Error(resultado.error);
      return resultado.equipo;
    }),
    asignaciones,
  };
}

export function MisEquipos({ heroes, misiones }: { heroes: Heroe[]; misiones: Mision[] }) {
  const { sesion, tratarError } = useSesion();
  const token = sesion?.token;
  const [datos, setDatos] = useState<EstadoCarga<Datos>>({ fase: "cargando" });
  const [editando, setEditando] = useState<number | null>(null);
  const [porEliminar, setPorEliminar] = useState<Equipo | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const recargar = useCallback(
    (clave: string) =>
      consultar(clave).then(
        (nuevos) => setDatos({ fase: "listo", datos: nuevos }),
        (fallo: unknown) => setDatos({ fase: "error", mensaje: tratarError(fallo) }),
      ),
    [tratarError],
  );

  useEffect(() => {
    if (token) void recargar(token);
  }, [token, recargar]);

  if (!token) {
    return (
      <p>
        <Link href="/ingresar">Inicia sesión</Link> para ver tus equipos guardados.
      </p>
    );
  }

  /** Ejecuta una operación y vuelve a consultar: la lista siempre refleja el servidor. */
  const operar = async (accion: () => Promise<unknown>, exito: string) => {
    setMensaje("");
    setError("");
    try {
      await accion();
      setMensaje(exito);
    } catch (fallo) {
      setError(tratarError(fallo));
    }
    await recargar(token);
  };

  const mostrarFallo = (fallo: unknown) => setError(tratarError(fallo));

  const guardarCambios = (equipo: Equipo, entrada: EntradaEquipo) => {
    setEditando(null);
    const mismosIntegrantes = entrada.integrantes.join() === equipo.integrantes.join();
    // PATCH si solo cambia el nombre; PUT si se reemplazan los integrantes
    void operar(
      () =>
        mismosIntegrantes
          ? actualizarEquipo(token, equipo.id, { nombre: entrada.nombre })
          : reemplazarEquipo(token, equipo.id, entrada),
      "Cambios guardados",
    );
  };

  const nombreHeroe = (id: number) => heroes.find((h) => h.id === id)?.nombre ?? `Héroe ${id}`;
  const nombreMision = (id: number) => misiones.find((m) => m.id === id)?.nombre ?? `Misión ${id}`;
  const opcionesMision = misiones.map((m) => (
    <option key={m.id} value={m.id}>
      {m.nombre}
    </option>
  ));

  return (
    <>
      <p role="status">{mensaje}</p>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {datos.fase === "cargando" && <p role="status">Consultando tus equipos…</p>}
      {datos.fase === "error" && (
        <div role="alert">
          <p className="error">{datos.mensaje}</p>
          <button type="button" className="boton-secundario" onClick={() => void recargar(token)}>
            Reintentar
          </button>
        </div>
      )}
      {datos.fase === "listo" && datos.datos.equipos.length === 0 && (
        <p>
          Todavía no tienes equipos. <Link href="/">Elige una misión</Link>.
        </p>
      )}
      {datos.fase === "listo" && (
        <ul className="lista-equipos">
          {datos.datos.equipos.map((equipo) => (
            <li key={equipo.id} className="superficie">
              {editando === equipo.id ? (
                <EditarEquipo
                  equipo={equipo}
                  heroes={heroes}
                  onGuardar={(entrada) => guardarCambios(equipo, entrada)}
                  onCancelar={() => setEditando(null)}
                />
              ) : (
                <>
                  <h2>{equipo.nombre}</h2>
                  <p>{equipo.integrantes.map(nombreHeroe).join(", ")}</p>
                  <p>
                    Coste {equipo.coste} · Potencia {equipo.potencia} · {equipo.roles.join(", ")}
                  </p>
                  <div className="acciones">
                    <button type="button" className="boton-secundario" onClick={() => setEditando(equipo.id)}>
                      Editar
                    </button>
                    <button type="button" className="boton-secundario" onClick={() => setPorEliminar(equipo)}>
                      Eliminar
                    </button>
                    <button
                      type="button"
                      className="boton-secundario"
                      onClick={() =>
                        void obtenerEquipo(token, equipo.id).then(
                          (e) => setMensaje(`La API confirma: ${e.integrantes.length} integrantes, coste ${e.coste}`),
                          mostrarFallo,
                        )
                      }
                    >
                      Consultar en la API
                    </button>
                  </div>
                </>
              )}
              <ul className="asignaciones">
                {datos.datos.asignaciones
                  .filter((a) => a.equipoId === equipo.id)
                  .map((a) => (
                    <li key={a.id}>
                      <form
                        className="acciones"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const boton = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
                          const misionId = Number(new FormData(e.currentTarget).get("mision"));
                          void operar(
                            () =>
                              boton.value === "put"
                                ? reemplazarAsignacion(token, a.id, { equipoId: a.equipoId, misionId })
                                : actualizarAsignacion(token, a.id, { misionId }),
                            "Asignación actualizada",
                          );
                        }}
                      >
                        <label>
                          Misión asignada
                          <select name="mision" defaultValue={a.misionId}>
                            {opcionesMision}
                          </select>
                        </label>
                        <button className="boton-secundario" value="patch">
                          Cambiar misión
                        </button>
                        <button className="boton-secundario" value="put">
                          Reemplazar asignación
                        </button>
                        <button
                          type="button"
                          className="boton-secundario"
                          onClick={() =>
                            void obtenerAsignacion(token, a.id).then(
                              (r) => setMensaje(`La API confirma: ${nombreMision(r.misionId)}`),
                              mostrarFallo,
                            )
                          }
                        >
                          Comprobar
                        </button>
                        <button
                          type="button"
                          className="boton-secundario"
                          onClick={() => void operar(() => eliminarAsignacion(token, a.id), "Asignación quitada")}
                        >
                          Quitar asignación
                        </button>
                      </form>
                    </li>
                  ))}
              </ul>
              <form
                className="acciones"
                onSubmit={(e) => {
                  e.preventDefault();
                  const misionId = Number(new FormData(e.currentTarget).get("nueva"));
                  void operar(() => crearAsignacion(token, { equipoId: equipo.id, misionId }), "Asignación creada");
                }}
              >
                <label>
                  Nueva asignación
                  <select name="nueva">{opcionesMision}</select>
                </label>
                <button className="boton-secundario">Asignar</button>
              </form>
            </li>
          ))}
        </ul>
      )}
      {porEliminar && (
        <DialogoConfirmar
          mensaje={`Se eliminará el equipo «${porEliminar.nombre}».`}
          onCancelar={() => setPorEliminar(null)}
          onConfirmar={() => {
            const { id } = porEliminar;
            setPorEliminar(null);
            // Con asignaciones la API responde 409 y se muestra su mensaje
            void operar(() => eliminarEquipo(token, id), "Equipo eliminado");
          }}
        />
      )}
    </>
  );
}
