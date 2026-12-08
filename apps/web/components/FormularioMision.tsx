"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { useSesion } from "../context/sesion";
import { explicar } from "../lib/errores";
import { cargarLugares, misionNuevaSchema, publicarMision, ROLES, type Lugar } from "../lib/misiones";

type Entrada = z.input<typeof misionNuevaSchema>;
type Salida = z.output<typeof misionNuevaSchema>;

const Fallo = ({ texto }: { texto?: string }) =>
  texto ? (
    <p role="alert" className="error">
      {texto}
    </p>
  ) : null;

export function FormularioMision() {
  const { sesion, tratarError } = useSesion();
  const [lugares, setLugares] = useState<EstadoCarga<Lugar[]>>({ fase: "cargando" });
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Entrada, unknown, Salida>({
    resolver: zodResolver(misionNuevaSchema),
    defaultValues: { nombre: "", lugarId: 1, presupuesto: 100, objetivo: 180, rolesRequeridos: [] },
  });

  useEffect(() => {
    const controlador = new AbortController();
    cargarLugares(controlador.signal).then(
      (datos) => setLugares({ fase: "listo", datos }),
      (fallo: unknown) => {
        if (!controlador.signal.aborted) setLugares({ fase: "error", mensaje: explicar(fallo) });
      },
    );
    // Al salir de la página se cancela la petición pendiente
    return () => controlador.abort();
  }, []);

  if (!sesion) {
    return (
      <p>
        <Link href="/ingresar">Inicia sesión</Link> para publicar misiones.
      </p>
    );
  }
  if (lugares.fase === "cargando") return <p role="status">Cargando lugares…</p>;
  if (lugares.fase === "error") return <p role="alert">{lugares.mensaje}</p>;

  const enviar = handleSubmit(async (datos) => {
    setMensaje("");
    setError("");
    try {
      const mision = await publicarMision(sesion.token, datos);
      setMensaje(`Misión publicada: ${mision.nombre} (n.º ${mision.id})`);
    } catch (fallo) {
      setError(tratarError(fallo));
    }
  });

  return (
    <form onSubmit={enviar} noValidate className="superficie formulario">
      <label>
        Nombre de la misión
        <input {...register("nombre")} />
      </label>
      <Fallo texto={errors.nombre?.message} />
      <label>
        Lugar
        <select {...register("lugarId")}>
          {lugares.datos.map((l) => (
            <option key={l.id} value={l.id}>
              {l.nombre}
            </option>
          ))}
        </select>
      </label>
      <Fallo texto={errors.lugarId?.message} />
      <label>
        Presupuesto
        <input type="number" {...register("presupuesto")} />
      </label>
      <Fallo texto={errors.presupuesto?.message} />
      <label>
        Potencia objetivo
        <input type="number" {...register("objetivo")} />
      </label>
      <Fallo texto={errors.objetivo?.message} />
      <fieldset>
        <legend>Roles requeridos</legend>
        {ROLES.map((rol) => (
          <label key={rol}>
            <input type="checkbox" value={rol} {...register("rolesRequeridos")} /> {rol}
          </label>
        ))}
      </fieldset>
      <Fallo texto={errors.rolesRequeridos?.message} />
      <button className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? "Publicando…" : "Publicar misión"}
      </button>
      <p role="status">{mensaje}</p>
      <Fallo texto={error} />
    </form>
  );
}
