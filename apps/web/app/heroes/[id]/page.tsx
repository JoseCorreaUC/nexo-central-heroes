import Link from "next/link";
import { notFound } from "next/navigation";
import { validarHeroes } from "../../../../../packages/dominio/esquemas";
import { Retrato } from "../../../components/Retrato";
import { estadoDe } from "../../../lib/errores";
import { obtenerHeroe } from "../../../lib/servicios";

export const dynamic = "force-dynamic";

async function buscar(id: number) {
  if (!Number.isInteger(id) || id <= 0) notFound();
  try {
    const [heroe] = validarHeroes([await obtenerHeroe(id)]);
    return heroe;
  } catch (error) {
    if (estadoDe(error) === 404) notFound();
    throw error;
  }
}

export default async function ExpedienteHeroe({ params }: { params: Promise<{ id: string }> }) {
  const heroe = await buscar(Number((await params).id));
  const { fuerza, inteligencia, velocidad, coste } = heroe;
  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <div className="expediente">
        <Retrato heroe={heroe} />
        <div>
          <p className="kicker">{heroe.rol}</p>
          <h1>{heroe.nombre}</h1>
          <p>{heroe.descripcion}</p>
          {heroe.poder && <p>Poder: {heroe.poder}</p>}
          <dl>
            {Object.entries({ fuerza, inteligencia, velocidad, coste }).map(([nombre, valor]) => (
              <div key={nombre}>
                <dt>{nombre}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </main>
  );
}
