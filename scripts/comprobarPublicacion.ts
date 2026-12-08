export async function comprobarPublicacion(frontend: string, api: string) {
  const estado = (url: string) =>
    fetch(url).then(
      (respuesta) => respuesta.status,
      () => null,
    );
  const [statusFrontend, statusApi] = await Promise.all([
    estado(`${frontend.replace(/\/+$/, "")}/catalogo`),
    estado(`${api.replace(/\/+$/, "")}/salud`),
  ]);
  return { lista: statusFrontend === 200 && statusApi === 200, frontend: statusFrontend, api: statusApi };
}
