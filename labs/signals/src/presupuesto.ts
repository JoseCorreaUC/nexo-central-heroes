import { computed, signal } from "@preact/signals-core";

export function crearPresupuesto(limite: number) {
  const costes = signal<number[]>([]);
  // Derivado: se recalcula solo cuando cambia costes, sin useEffect
  const disponible = computed(() => limite - costes.value.reduce((total, coste) => total + coste, 0));
  return {
    costes,
    disponible,
    añadir(coste: number) {
      costes.value = [...costes.value, coste];
    },
    retirar(indice: number) {
      costes.value = costes.value.filter((_, i) => i !== indice);
    },
  };
}
