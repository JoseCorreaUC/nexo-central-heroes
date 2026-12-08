import type { Heroe } from "../../../packages/dominio/tipos";

type Props = { heroe: Heroe; onReclutar: (heroe: Heroe) => void; reclutado?: boolean };

export function TarjetaHeroe({ heroe, onReclutar, reclutado = false }: Props) {
  const { arte } = heroe;
  return (
    <article>
      {arte && (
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
      )}
      <div className="ficha">
        <small>{heroe.rol}</small>
        <h3>{heroe.nombre}</h3>
        <p>{heroe.coste} créditos</p>
        <button className="boton-primario" aria-pressed={reclutado} onClick={() => onReclutar(heroe)}>
          {reclutado ? "Retirar" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}
