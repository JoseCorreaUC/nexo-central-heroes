export async function cargarCatalogoServidor(api: string): Promise<unknown> {
  const base = api.replace(/\/+$/, "");
  const respuesta = await fetch(`${base}/catalogo`, { cache: "no-store" });
  if (!respuesta.ok) {
    throw Object.assign(new Error(`No se pudo cargar el catálogo (${respuesta.status})`), {
      status: respuesta.status,
    });
  }
  return respuesta.json();
}
