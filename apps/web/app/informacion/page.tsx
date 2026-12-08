import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reglas · NEXO" };

// SSG: contenido fijo, se genera al construir y no envía JavaScript propio
export default function Reglas() {
  return (
    <main className="pagina">
      <p className="kicker">Información</p>
      <h1>Reglas de operación</h1>
      <ul>
        <li>Un equipo tiene de 2 a 4 héroes distintos.</li>
        <li>El coste no puede superar el presupuesto de la misión.</li>
        <li>El equipo debe cubrir todos los roles requeridos.</li>
        <li>Potencia = redondear la suma de (fuerza + inteligencia + velocidad) / 3.</li>
        <li>La sesión se guarda solo en memoria: al recargar hay que ingresar de nuevo.</li>
      </ul>
    </main>
  );
}
