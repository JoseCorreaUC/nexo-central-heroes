import { MisEquipos } from "../../components/MisEquipos";
import { cargarCatalogo } from "../../lib/datos";

export const dynamic = "force-dynamic";

export default async function Equipos() {
  const { heroes, misiones } = await cargarCatalogo();
  return (
    <main className="pagina">
      <p className="kicker">Operaciones guardadas</p>
      <h1>Mis equipos</h1>
      <MisEquipos heroes={heroes} misiones={misiones} />
    </main>
  );
}
