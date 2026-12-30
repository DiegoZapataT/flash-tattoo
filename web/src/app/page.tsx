import { Suspense } from "react";
import BotonTema from "@/components/BotonTema";
import Galeria from "@/components/Galeria";
import Idea from "@/components/Idea";

type Props = {
  searchParams: Promise<{ estilo?: string | string[] }>;
};

export default function Home({ searchParams }: Props) {
  return (
    <main className="p-3 sm:p-6">
      <div className="mx-auto max-w-[1232px] border-4 border-tinta p-2">
        <div className="border-[1.5px] border-tinta px-5 pt-4 pb-16 sm:px-14">
          <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <a
              href="#idea"
              className="flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-rojo"
            >
              Cuéntame tu idea
            </a>
            <BotonTema />
          </header>

          <section className="pt-8 pb-11 text-center">
            <h1 className="titulo-flash font-cartel text-[clamp(64px,17vw,220px)] leading-[0.95] text-rojo">
              FLASH
            </h1>
            <p className="mx-auto mt-5 max-w-[560px] text-xl text-balance">
              Elige un diseño de la lámina o cuéntame el tuyo y lo conversamos.
            </p>
          </section>

          <Suspense fallback={<p className="py-16 text-center">Cargando diseños…</p>}>
            <Galeria searchParams={searchParams} />
          </Suspense>
        </div>
      </div>

      <Idea />
    </main>
  );
}