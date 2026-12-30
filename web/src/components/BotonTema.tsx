"use client";

export default function BotonTema() {
  function cambiarTema() {
    const raiz = document.documentElement;
    const nuevo = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";

    raiz.dataset.tema = nuevo;
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      // Sin almacenamiento, el tema dura solo esta visita
    }
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      className="flex min-h-11 cursor-pointer items-center gap-2 border-2 border-tinta px-4 font-semibold transition-colors hover:bg-tinta hover:text-fondo"
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path className="dark:hidden" d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z" />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
        </g>
      </svg>
      <span className="dark:hidden">Modo oscuro</span>
      <span className="hidden dark:inline">Modo claro</span>
    </button>
  );
}