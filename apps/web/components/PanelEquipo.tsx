"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { potenciaEquipo } from "../../../packages/dominio/potencia";
import { problemasDeMision } from "../../../packages/dominio/reglas";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import type { Mision } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { useMotorPotencia } from "../hooks/useMotorPotencia";
import { asignarEquipo } from "../lib/consultas";
import { equipoSchema } from "../lib/formulario";
import { interpretarEquipo } from "../lib/respuestaEquipo";
import { crearEquipo } from "../lib/servicios";
import type { Equipo, Heroe } from "../lib/tipos";

const esquema = z.object({
  nombre: equipoSchema.shape.nombre,
  miembros: z
    .array(z.object({ heroeId: z.number().int().positive() }))
    .min(2, "Elige al menos 2 héroes")
    .max(4, "Máximo 4 héroes"),
});
type Campos = z.infer<typeof esquema>;

export function PanelEquipo({ mision, heroes }: { mision: Mision; heroes: Heroe[] }) {
  const { ids, despachar } = useEquipo();
  const { sesion, tratarError } = useSesion();
  const { media, motor } = useMotorPotencia();
  const [guardado, setGuardado] = useState<Equipo | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [asignando, setAsignando] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Campos>({ resolver: zodResolver(esquema), defaultValues: { nombre: "", miembros: [] } });
  const { fields, replace } = useFieldArray({ control, name: "miembros" });

  // Los campos de integrantes siguen al equipo del Context
  useEffect(() => {
    replace(ids.map((heroeId) => ({ heroeId })));
  }, [ids, replace]);

  const equipo = ids.flatMap((id) => heroes.find((h) => h.id === id) ?? []);
  const { coste, roles } = resumirEquipo(equipo);
  const potencia = potenciaEquipo(equipo, media);
  const problemas = problemasDeMision(equipo, mision);
  const sinCambios = guardado !== null && guardado.integrantes.join() === ids.join();

  const guardar = handleSubmit(async ({ nombre, miembros }) => {
    if (!sesion) return;
    setMensaje("");
    setError("");
    try {
      const respuesta = interpretarEquipo(
        await crearEquipo(sesion.token, { nombre, integrantes: miembros.map((m) => m.heroeId) }),
      );
      if (!respuesta.ok) return setError(respuesta.error);
      setGuardado(respuesta.equipo);
      setMensaje(`Equipo guardado: ${respuesta.equipo.nombre}`);
    } catch (fallo) {
      setError(tratarError(fallo));
    }
  });

  const asignar = async () => {
    if (!sesion || !guardado) return;
    setAsignando(true);
    setError("");
    try {
      await asignarEquipo(sesion.token, { equipoId: guardado.id, misionId: mision.id });
      setMensaje(`Equipo asignado a ${mision.nombre}`);
    } catch (fallo) {
      setError(tratarError(fallo));
    } finally {
      setAsignando(false);
    }
  };

  const importar = async (texto: string) => {
    // Import dinámico: el validador solo se descarga si se importa una selección
    const { normalizarIds } = await import("../../../packages/dominio/normalizarIds");
    let valor: unknown;
    try {
      valor = JSON.parse(texto);
    } catch {
      return setError("La selección debe ser un JSON, por ejemplo [1, 2, 3]");
    }
    const validos = normalizarIds(valor).filter((id) => heroes.some((h) => h.id === id));
    if (!Array.isArray(valor) || validos.length !== valor.length || validos.length > 4) {
      return setError("La selección tiene IDs inválidos, repetidos o más de cuatro");
    }
    setError("");
    despachar({ tipo: "vaciar" });
    validos.forEach((id) => despachar({ tipo: "añadir", id }));
  };

  return (
    <aside className="superficie panel-equipo" aria-label="Tu equipo">
      <p className="kicker">{ids.length} de 4 héroes</p>
      <form onSubmit={guardar} noValidate>
        <ol className="puestos">
          {fields.map((campo, i) => {
            const heroe = heroes.find((h) => h.id === campo.heroeId);
            return (
              <li key={campo.id}>
                <input type="hidden" {...register(`miembros.${i}.heroeId`, { valueAsNumber: true })} />
                <span>{heroe?.nombre}</span>
                <button
                  type="button"
                  className="boton-secundario"
                  aria-label={`Quitar a ${heroe?.nombre}`}
                  onClick={() => despachar({ tipo: "retirar", id: campo.heroeId })}
                >
                  Quitar
                </button>
              </li>
            );
          })}
          {Array.from({ length: Math.max(0, 4 - fields.length) }, (_, i) => (
            <li key={`libre-${i}`} className="libre">
              Puesto libre
            </li>
          ))}
        </ol>
        {errors.miembros && (
          <p role="alert" className="error">
            {errors.miembros.root?.message ?? errors.miembros.message}
          </p>
        )}
        <p className={coste > mision.presupuesto ? "error" : undefined}>
          Coste {coste} / {mision.presupuesto}
        </p>
        <p>
          Potencia {potencia} / {mision.objetivo} <small>(motor {motor})</small>
        </p>
        <p>Roles: {roles.join(", ") || "ninguno"}</p>
        {ids.length > 0 && problemas.length > 0 && (
          <ul className="problemas" aria-label="Requisitos pendientes">
            {problemas.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        <label>
          Nombre del equipo
          <input {...register("nombre")} aria-invalid={Boolean(errors.nombre)} maxLength={60} />
        </label>
        {errors.nombre && (
          <p role="alert" className="error">
            {errors.nombre.message}
          </p>
        )}
        {sesion ? (
          <button className="boton-primario" disabled={isSubmitting}>
            {isSubmitting ? "Guardando…" : "Guardar equipo"}
          </button>
        ) : (
          <p>
            <Link href="/ingresar">Inicia sesión</Link> para guardar tu equipo.
          </p>
        )}
      </form>
      {sesion && guardado && (
        <button
          type="button"
          className="boton-secundario"
          onClick={asignar}
          disabled={asignando || !sinCambios || problemas.length > 0}
        >
          {asignando ? "Asignando…" : "Asignar a esta misión"}
        </button>
      )}
      <p role="status">{mensaje}</p>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <details>
        <summary>Importar selección</summary>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void importar(String(new FormData(e.currentTarget).get("seleccion")));
          }}
        >
          <label>
            IDs en JSON
            <input name="seleccion" placeholder="[1, 2, 3]" />
          </label>
          <button className="boton-secundario">Importar</button>
        </form>
      </details>
      <button type="button" className="boton-secundario" onClick={() => despachar({ tipo: "vaciar" })}>
        Vaciar equipo
      </button>
    </aside>
  );
}
