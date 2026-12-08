"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { cacheHeroes } from "../lib/catalogoCliente";
import { explicar } from "../lib/errores";
import type { Heroe } from "../lib/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";

/** Recibe los héroes que renderizó el servidor y filtra en el cliente. Los filtros viven en la URL. */
export function ListaHeroes({ iniciales }: { iniciales: Heroe[] }) {
  const parametros = useSearchParams();
  const nombre = parametros.get("nombre") ?? "";
  const rol = parametros.get("rol") ?? "";
  const [heroes, setHeroes] = useState(iniciales);
  const [estado, setEstado] = useState<{ cargando: boolean; error: string }>({ cargando: false, error: "" });

  const filtrar = (nuevoNombre: string, nuevoRol: string) =>
    window.history.replaceState(null, "", `?${serializarFiltros(nuevoNombre, nuevoRol)}`);

  const actualizar = async () => {
    setEstado({ cargando: true, error: "" });
    cacheHeroes.invalidar();
    try {
      setHeroes(await cacheHeroes.obtener());
      setEstado({ cargando: false, error: "" });
    } catch (error) {
      setEstado({ cargando: false, error: explicar(error) });
    }
  };

  const roles = [...new Set(heroes.map((h) => h.rol))];
  const visibles = filtrarHeroes(heroes, nombre).filter((h) => !rol || h.rol === rol);

  return (
    <>
      <form className="filtros" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Buscar por nombre
          <input type="search" value={nombre} onChange={(e) => filtrar(e.target.value, rol)} />
        </label>
        <label>
          Rol
          <select value={rol} onChange={(e) => filtrar(nombre, e.target.value)}>
            <option value="">Todos</option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <button type="button" className="boton-secundario" onClick={actualizar} disabled={estado.cargando}>
          {estado.cargando ? "Actualizando…" : "Actualizar"}
        </button>
      </form>
      {estado.error && (
        <p role="alert" className="error">
          {estado.error}
        </p>
      )}
      {visibles.length === 0 ? (
        <p>Sin héroes con esos filtros.</p>
      ) : (
        <div className="rejilla">
          {visibles.map((heroe) => (
            <TarjetaHeroe key={heroe.id} heroe={heroe} />
          ))}
        </div>
      )}
    </>
  );
}
