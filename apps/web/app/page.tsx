import Image from "next/image";
import Link from "next/link";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { cargarCatalogo } from "../lib/datos";

export const dynamic = "force-dynamic";

// Campaña: componente de servidor con las misiones publicadas
export default async function Campana() {
  const { misiones } = await cargarCatalogo();
  return (
    <main className="pagina">
      <section aria-labelledby="titulo-portada" className="portada">
        <Image
          src="https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/ciudad-misiones.png"
          alt="Vista de Ciudad Nexo"
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="portada-imagen"
        />
        <div className="portada-texto">
          <p className="kicker">Ciudad Nexo / Sector 07</p>
          <h1 id="titulo-portada">Forma tu escuadrón. Protege la ciudad.</h1>
          <p>Recluta de dos a cuatro héroes, cumple los requisitos y guarda tu operación.</p>
          <Link href={`/formacion/${misiones[0]?.id ?? 1}`} className="boton-primario">
            Empezar misión
          </Link>
        </div>
      </section>
      <section aria-labelledby="titulo-misiones">
        <h2 id="titulo-misiones">Misiones</h2>
        <div className="rejilla">
          {misiones.map((mision) => {
            const { nombre, presupuesto } = etiquetaMision(mision);
            return (
              <article key={mision.id} className="superficie">
                <p className="kicker">{mision.riesgo ?? "Misión nueva"}</p>
                <h3>{nombre}</h3>
                <p>
                  Presupuesto {presupuesto} · Potencia {mision.objetivo}
                </p>
                <p>Roles: {mision.rolesRequeridos.join(", ")}</p>
                <Link href={`/formacion/${mision.id}`}>Formar equipo para esta misión</Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
