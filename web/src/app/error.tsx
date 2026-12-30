"use client";

export default function ErrorPagina() {
  return (
    <main className="grid min-h-screen place-content-center gap-5 p-6 text-center">
      <h1 className="font-cartel text-4xl">No pudimos cargar los diseños</h1>
      <p className="text-lg">Prueba de nuevo en unos minutos.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mx-auto min-h-11 cursor-pointer bg-tinta px-6 font-semibold text-fondo"
      >
        Volver a cargar
      </button>
    </main>
  );
}