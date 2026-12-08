"use client";

import { useEquipo } from "../context/equipo";
import type { Heroe } from "../lib/tipos";
import { EnlaceHeroe } from "./EnlaceHeroe";
import { Retrato } from "./Retrato";
import styles from "./TarjetaHeroe.module.css";

export function TarjetaHeroe({ heroe }: { heroe: Heroe }) {
  const { ids, despachar } = useEquipo();
  const seleccionada = ids.includes(heroe.id);
  return (
    <article className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}>
      <Retrato heroe={heroe} />
      <div className={styles.cuerpo}>
        <span className={styles.rol}>{heroe.rol}</span>
        <h3 className={styles.nombre}>
          <EnlaceHeroe heroe={heroe} />
        </h3>
        <p>
          {heroe.coste} créditos · F {heroe.fuerza} · I {heroe.inteligencia} · V {heroe.velocidad}
        </p>
        <button
          type="button"
          className="boton-primario"
          disabled={!seleccionada && ids.length >= 4}
          onClick={() => despachar({ tipo: seleccionada ? "retirar" : "añadir", id: heroe.id })}
        >
          {seleccionada ? "Retirar" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}
