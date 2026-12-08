"use client";

export default function ErrorDePagina({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="pagina">
      <div role="alert">
        <h1>Conexión interrumpida</h1>
        <p>No pudimos traer los datos de la API. Revisa tu conexión e inténtalo de nuevo.</p>
        <button type="button" className="boton-primario" onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
