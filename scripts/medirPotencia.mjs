// Compara WASM y JavaScript, contando también la carga del binario.
import { readFileSync } from "node:fs";

const mediaJs = (f, i, v) => (f + i + v) / 3;
const llamadas = 5_000_000;
const medir = (media) => {
  const inicio = performance.now();
  let total = 0;
  for (let n = 0; n < llamadas; n++) total += media(n % 100, 61, 61);
  return { ms: +(performance.now() - inicio).toFixed(1), total: Math.round(total) };
};

const inicio = performance.now();
const binario = readFileSync("labs/vite/public/potencia.wasm");
const { instance } = await WebAssembly.instantiate(binario);
const cargaMs = +(performance.now() - inicio).toFixed(2);

console.log({ bytes: binario.length, cargaMs, llamadas, js: medir(mediaJs), wasm: medir(instance.exports.media) });
