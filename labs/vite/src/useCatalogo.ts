import { useCallback, useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { mensajeDeError, type EstadoCarga } from "../../../packages/dominio/estado";
import { validarHeroes } from "../../../packages/dominio/esquemas";
import type { Heroe } from "../../../packages/dominio/tipos";

const API = import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

export function useCatalogo() {
  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({ fase: "cargando" });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setEstado({ fase: "cargando" });
    cargarJSON<{ heroes: unknown }>(`${API}/catalogo`, controller.signal)
      .then(({ heroes }) => setEstado({ fase: "listo", datos: validarHeroes(heroes) }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setEstado({ fase: "error", mensaje: mensajeDeError(error) });
      });
    // La limpieza cancela la petición al desmontar o reintentar
    return () => controller.abort();
  }, [intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { estado, reintentar };
}
