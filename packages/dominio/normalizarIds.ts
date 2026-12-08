export function normalizarIds(valor: unknown): number[] {
  if (!Array.isArray(valor)) return [];
  // Number.isInteger no convierte "2" ni true, a diferencia de map(Number)
  const enteros = valor.filter((id): id is number => Number.isInteger(id) && (id as number) > 0);
  return [...new Set(enteros)];
}
