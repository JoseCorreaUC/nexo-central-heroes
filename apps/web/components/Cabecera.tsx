"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSesion } from "../context/sesion";
import { cerrarSesion } from "../lib/autenticacion";
import { estadoDe, explicar } from "../lib/errores";

const enlaces = [
  { href: "/", texto: "Campaña" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/equipos", texto: "Mis equipos" },
  { href: "/informacion", texto: "Reglas" },
];

export function Cabecera() {
  const ruta = usePathname();
  const { sesion, limpiarSesion } = useSesion();
  const [error, setError] = useState("");
  const [saliendo, setSaliendo] = useState(false);
  const actual = (href: string) => (ruta === href ? "page" : undefined);

  const salir = async () => {
    if (!sesion) return;
    setSaliendo(true);
    setError("");
    try {
      await cerrarSesion(sesion.token);
      limpiarSesion();
    } catch (fallo) {
      // Con 401 el token ya no sirve; con un fallo de red se puede reintentar
      if (estadoDe(fallo) === 401) limpiarSesion();
      else setError(explicar(fallo));
    } finally {
      setSaliendo(false);
    }
  };

  return (
    <header className="cabecera-app">
      <Link href="/" className="marca">
        NEXO
      </Link>
      <nav aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} aria-current={actual(enlace.href)}>
            {enlace.texto}
          </Link>
        ))}
        {/* La API decide el permiso: un operador verá «Acceso denegado» al publicar */}
        {sesion && (
          <Link href="/coordinacion" aria-current={actual("/coordinacion")}>
            Coordinación
          </Link>
        )}
      </nav>
      {sesion ? (
        <div className="sesion-app">
          <span>
            {sesion.usuario.usuario} · {sesion.usuario.rol}
          </span>
          <button type="button" className="boton-primario" onClick={salir} disabled={saliendo}>
            Salir
          </button>
          {error && (
            <span role="alert" className="error">
              {error}
            </span>
          )}
        </div>
      ) : (
        <Link href="/ingresar" className="boton-primario">
          Ingresar
        </Link>
      )}
    </header>
  );
}
