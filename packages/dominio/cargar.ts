export async function cargarJSON<T>(url: string, signal?: AbortSignal): Promise<T> {
  const respuesta = await fetch(url, { signal });
  if (!respuesta.ok) throw new Error(`La petición falló (${respuesta.status})`);
  return (await respuesta.json()) as T;
}
