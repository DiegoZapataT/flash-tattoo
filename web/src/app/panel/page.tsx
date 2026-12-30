import type { Metadata } from "next";
import { Suspense } from "react";
import BotonTema from "@/components/BotonTema";
import Solicitudes from "@/components/Solicitudes";
import { salir } from "./acciones";

export const metadata: Metadata = {
  title: "Solicitudes | Flash",
  robots: { index: false },
};

export default function PaginaPanel() {
  return (
    <main className="mx-auto max-w-[900px] px-5 py-8">
      <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-cartel text-[clamp(34px,6vw,52px)] leading-none text-rojo">
          Solicitudes
        </h1>
        <div className="flex flex-wrap gap-3">
          <BotonTema />
          <form action={salir}>
            <button className="min-h-11 cursor-pointer font-semibold underline underline-offset-4">
              Salir
            </button>
          </form>
        </div>
      </header>

      <Suspense fallback={<p className="py-16">Cargando solicitudes…</p>}>
        <Solicitudes />
      </Suspense>
    </main>
  );
}