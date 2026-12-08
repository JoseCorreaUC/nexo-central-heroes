import { Suspense } from "react";
import { ListaHeroes } from "../../components/ListaHeroes";
import { cargarCatalogo } from "../../lib/datos";

export const dynamic = "force-dynamic";

// SSR: el HTML inicial ya incluye los héroes; solo la lista filtrable se hidrata
export default async function Catalogo() {
  const { heroes } = await cargarCatalogo();
  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <Suspense fallback={<p role="status">Preparando filtros…</p>}>
        <ListaHeroes iniciales={heroes} />
      </Suspense>
    </main>
  );
}
