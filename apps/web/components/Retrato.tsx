import type { Heroe } from "../lib/tipos";

/** Recorta el retrato del héroe dentro del atlas de imágenes. */
export function Retrato({ heroe }: { heroe: Heroe }) {
  const { arte } = heroe;
  if (!arte) return null;
  return (
    <div
      className="retrato"
      role="img"
      aria-label={heroe.nombre}
      style={{
        backgroundImage: `url(${arte.retrato})`,
        backgroundSize: `${arte.columnas * 100}% ${arte.filas * 100}%`,
        backgroundPosition: `${(arte.columna / (arte.columnas - 1)) * 100}% ${(arte.fila / (arte.filas - 1)) * 100}%`,
      }}
    />
  );
}
