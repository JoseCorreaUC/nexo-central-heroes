export function etiquetaMision(mision?: { nombre?: string | null; presupuesto?: number | null }) {
  // ?? conserva 0 y "" (con || se perderían)
  return { nombre: mision?.nombre ?? "Sin misión", presupuesto: mision?.presupuesto ?? 100 };
}
