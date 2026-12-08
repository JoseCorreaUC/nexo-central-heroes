import { useReducer, useState } from "react";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { reclutar, sumarCreditos } from "../../../packages/dominio/reclutar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import type { Heroe } from "../../../packages/dominio/tipos";
import { EstadoCatalogo } from "./EstadoCatalogo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { useCatalogo } from "./useCatalogo";

export function App() {
  const { estado, reintentar } = useCatalogo();
  const [texto, setTexto] = useState(() => new URLSearchParams(location.search).get("nombre") ?? "");
  const [ids, despachar] = useReducer(equipoReducer, []);
  const [elegido, setElegido] = useState("");

  const heroes = estado.fase === "listo" ? estado.datos : [];
  const equipo = ids.reduce<Heroe[]>((acumulado, id) => {
    const heroe = heroes.find((h) => h.id === id);
    return heroe ? reclutar(acumulado, heroe) : acumulado;
  }, []);
  const { potencia, roles } = resumirEquipo(equipo);
  const coste = sumarCreditos(...equipo.map((h) => h.coste));
  const mision = etiquetaMision();
  const visibles = filtrarHeroes(heroes, texto);

  const buscar = (valor: string) => {
    setTexto(valor);
    history.replaceState(null, "", `?${serializarFiltros(valor, "")}`);
  };
  const alternar = (heroe: Heroe) => {
    setElegido(heroe.nombre);
    despachar({ tipo: ids.includes(heroe.id) ? "retirar" : "añadir", id: heroe.id });
  };

  return (
    <main>
      <header>
        <p className="kicker">RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Laboratorio de la central de héroes.</p>
      </header>
      <section className="superficie" aria-live="polite">
        <h2>
          Equipo ({equipo.length}/4) · {mision.nombre}
        </h2>
        <p>
          Coste {coste}/{mision.presupuesto} · Potencia {potencia} · Roles: {roles.join(", ") || "ninguno"}
        </p>
        {elegido && <p>Último héroe elegido: {elegido}</p>}
        <button type="button" onClick={() => despachar({ tipo: "vaciar" })}>
          Vaciar equipo
        </button>
      </section>
      <label>
        Buscar por nombre <input type="search" value={texto} onChange={(e) => buscar(e.target.value)} />
      </label>
      {estado.fase !== "listo" || visibles.length === 0 ? (
        <EstadoCatalogo
          estado={estado.fase}
          heroes={[]}
          error={estado.fase === "error" ? estado.mensaje : undefined}
          onReintentar={reintentar}
          onSeleccionar={() => undefined}
        />
      ) : (
        <>
          <h2>{visibles.length} héroes disponibles</h2>
          <div className="catalogo">
            {visibles.map((heroe) => (
              <TarjetaHeroe key={heroe.id} heroe={heroe} reclutado={ids.includes(heroe.id)} onReclutar={alternar} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
