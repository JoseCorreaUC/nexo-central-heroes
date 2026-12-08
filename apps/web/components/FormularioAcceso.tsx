"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSesion } from "../context/sesion";
import { iniciarSesion, obtenerUsuarioActual, registrarUsuario } from "../lib/autenticacion";
import { explicar } from "../lib/errores";
import type { Credenciales } from "../lib/tipos";

const esquema = z.object({
  usuario: z.string().regex(/^[a-z0-9_-]{3,40}$/, "De 3 a 40: minúsculas sin tildes, números, guion o guion bajo"),
  clave: z.string().min(10, "Mínimo 10 caracteres").max(128, "Máximo 128 caracteres"),
});

export function FormularioAcceso() {
  const router = useRouter();
  const { guardarSesion, aviso } = useSesion();
  const [modo, setModo] = useState<"ingresar" | "registro">("ingresar");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Credenciales>({ resolver: zodResolver(esquema), defaultValues: { usuario: "", clave: "" } });

  const enviar = handleSubmit(async (datos) => {
    setError("");
    try {
      const sesion = await (modo === "ingresar" ? iniciarSesion(datos) : registrarUsuario(datos));
      // El rol que muestra la interfaz es el que confirma /auth/me
      guardarSesion({ ...sesion, usuario: await obtenerUsuarioActual(sesion.token) });
      router.push("/");
    } catch (fallo) {
      setError(explicar(fallo));
    }
  });

  return (
    <form onSubmit={enviar} noValidate className="superficie formulario">
      {aviso && <p role="alert">{aviso}</p>}
      <fieldset>
        <legend>¿Qué quieres hacer?</legend>
        <label>
          <input type="radio" name="modo" checked={modo === "ingresar"} onChange={() => setModo("ingresar")} /> Tengo
          cuenta
        </label>
        <label>
          <input type="radio" name="modo" checked={modo === "registro"} onChange={() => setModo("registro")} /> Crear
          cuenta
        </label>
      </fieldset>
      <label>
        Alias
        <input {...register("usuario")} autoComplete="username" aria-invalid={Boolean(errors.usuario)} />
      </label>
      {errors.usuario && (
        <p role="alert" className="error">
          {errors.usuario.message}
        </p>
      )}
      <label>
        Clave
        <input
          type="password"
          {...register("clave")}
          autoComplete={modo === "ingresar" ? "current-password" : "new-password"}
          aria-invalid={Boolean(errors.clave)}
        />
      </label>
      {errors.clave && (
        <p role="alert" className="error">
          {errors.clave.message}
        </p>
      )}
      <button className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? "Ingresando…" : modo === "ingresar" ? "Ingresar" : "Registrarme"}
      </button>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
    </form>
  );
}
