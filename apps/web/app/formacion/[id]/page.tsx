import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Briefing } from "../../../components/Briefing";
import { ListaHeroes } from "../../../components/ListaHeroes";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { cargarCatalogo } from "../../../lib/datos";

export const dynamic = "force-dynamic";

// El servidor carga los datos; el planificador (lista y panel) se ejecuta en el cliente
export default async function Formacion({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { heroes, misiones } = await cargarCatalogo();
  const mision = misiones.find((m) => m.id === Number(id));
  if (!mision) notFound();
  return (
    <main className="pagina tema-formacion">
      <Link href="/">← Volver a la campaña</Link>
      <p className="kicker">Cuartel de operaciones</p>
      <h1>{mision.nombre}</h1>
      <Briefing mision={mision} />
      <div className="dos-columnas">
        <section aria-label="Héroes disponibles">
          <Suspense fallback={<p role="status">Preparando héroes…</p>}>
            <ListaHeroes iniciales={heroes} />
          </Suspense>
        </section>
        <PanelEquipo mision={mision} heroes={heroes} />
      </div>
    </main>
  );
}
