export function crearCacheCatalogo<T>(cargar: () => Promise<T>) {
  let guardada: Promise<T> | null = null;
  return {
    obtener(): Promise<T> {
      if (guardada) return guardada;
      const peticion = cargar();
      guardada = peticion;
      // Un fallo no se guarda. Solo se borra si nadie invalidó y pidió de nuevo entretanto
      peticion.catch(() => {
        if (guardada === peticion) guardada = null;
      });
      return peticion;
    },
    invalidar() {
      guardada = null;
    },
  };
}
