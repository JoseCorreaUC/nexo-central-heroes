import Link from "next/link";

export default function NoEncontrado() {
  return (
    <main className="pagina">
      <h1>No encontrado</h1>
      <p>La página o el expediente que buscas no existe.</p>
      <Link href="/">Volver a la campaña</Link>
    </main>
  );
}
