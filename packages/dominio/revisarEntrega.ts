export type Evidencia = { paso: number; ruta: string; simbolo: string; prueba: string };

export function revisarEntrega(evidencias: Evidencia[]) {
  const faltantes: number[] = [];
  for (let paso = 1; paso <= 29; paso++) {
    const delPaso = evidencias.filter((e) => e.paso === paso);
    const completa =
      delPaso.length === 1 && [delPaso[0].ruta, delPaso[0].simbolo, delPaso[0].prueba].every((c) => c?.trim());
    if (!completa) faltantes.push(paso);
  }
  return { lista: faltantes.length === 0, faltantes };
}
