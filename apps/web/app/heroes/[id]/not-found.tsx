import Link from "next/link";

export default function HeroeNoEncontrado() {
  return (
    <main className="pagina">
      <h1>Expediente no encontrado</h1>
      <Link href="/catalogo">Volver al catálogo</Link>
    </main>
  );
}
