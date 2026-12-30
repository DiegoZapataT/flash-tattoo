import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FormularioEntrar from "@/components/FormularioEntrar";

export const metadata: Metadata = {
  title: "Entrar | Flash",
  robots: { index: false },
};

const dibujo =
  "hidden h-auto w-[210px] justify-self-center dark:bg-papel dark:p-4 lg:block";

export default function PaginaEntrar() {
  return (
    <main className="flex min-h-screen p-3 sm:p-6">
      <div className="flex w-full border-4 border-tinta p-2">
        <div className="grid w-full items-center gap-8 border-[1.5px] border-tinta px-5 py-10 lg:grid-cols-[1fr_400px_1fr]">
          <Image
            src="/demo/daga.svg"
            alt=""
            width={600}
            height={720}
            loading="eager"
            className={`${dibujo} -rotate-6`}
          />

          <div className="mx-auto w-full max-w-[400px]">
            <h1 className="titulo-flash font-cartel text-[clamp(56px,14vw,92px)] leading-none text-rojo">
              FLASH
            </h1>
            <p className="mt-3 mb-8 text-xl">Entra para ver quién quiere tatuarse.</p>

            <FormularioEntrar />

            <Link href="/" className="font-semibold underline underline-offset-4 hover:text-rojo">
              Volver a la galería
            </Link>
          </div>

          <Image
            src="/demo/rosa.svg"
            alt=""
            width={600}
            height={720}
            loading="eager"
            className={`${dibujo} rotate-6`}
          />
        </div>
      </div>
    </main>
  );
}