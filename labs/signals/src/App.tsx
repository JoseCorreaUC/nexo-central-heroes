import { useSignals } from "@preact/signals-react/runtime";
import { Profiler, useState } from "react";
import { crearPresupuesto } from "./presupuesto";

const presupuesto = crearPresupuesto(100);
// Contadores de renders, para comparar ambos enfoques
const renders = { signals: 0, react: 0 };

function ConSignals() {
  useSignals();
  return (
    <section>
      <h2>Signals</h2>
      <p>Disponible: {presupuesto.disponible.value}</p>
      <button onClick={() => presupuesto.añadir(25)}>Reclutar (25)</button>
      <ul>
        {presupuesto.costes.value.map((coste, i) => (
          <li key={i}>
            {coste} <button onClick={() => presupuesto.retirar(i)}>Retirar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ConEstado() {
  const [costes, setCostes] = useState<number[]>([]);
  const disponible = 100 - costes.reduce((total, coste) => total + coste, 0);
  return (
    <section>
      <h2>React useState</h2>
      <p>Disponible: {disponible}</p>
      <button onClick={() => setCostes((c) => [...c, 25])}>Reclutar (25)</button>
      <ul>
        {costes.map((coste, i) => (
          <li key={i}>
            {coste} <button onClick={() => setCostes((c) => c.filter((_, j) => j !== i))}>Retirar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [medida, setMedida] = useState("");
  return (
    <main>
      <h1>Laboratorio de signals</h1>
      <Profiler id="signals" onRender={() => renders.signals++}>
        <ConSignals />
      </Profiler>
      <Profiler id="react" onRender={() => renders.react++}>
        <ConEstado />
      </Profiler>
      <button onClick={() => setMedida(`signals: ${renders.signals} renders · useState: ${renders.react} renders`)}>
        Mostrar renders
      </button>
      <p role="status">{medida}</p>
    </main>
  );
}
