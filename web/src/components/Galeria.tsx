import Image from "next/image";
import Link from "next/link";
import { obtenerEstilos, obtenerTrabajos } from "@/lib/api";

const giros = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];

type Props = {
  searchParams: Promise<{ estilo?: string | string[] }>;
};

export default async function Galeria({ searchParams }: Props) {
  const { estilo } = await searchParams;
  const elegido = typeof estilo === "string" ? estilo : undefined;

  const [estilos, trabajos] = await Promise.all([
    obtenerEstilos(),
    obtenerTrabajos(elegido),
  ]);

  const filtros = [
    { texto: "Todo", href: "/", activo: !elegido },
    ...estilos.map((nombre) => ({
      texto: nombre,
      href: `/?estilo=${encodeURIComponent(nombre)}`,
      activo: nombre === elegido,
    })),
  ];

  return (
    <>
      <nav aria-label="Filtrar por estilo" className="mb-12 flex flex-wrap justify-center gap-2.5">
        {filtros.map((filtro) => (
          <Link
            key={filtro.texto}
            href={filtro.href}
            scroll={false}
            aria-current={filtro.activo ? "page" : undefined}
            className={`flex min-h-11 items-center border-2 border-tinta px-5 font-semibold ${
              filtro.activo ? "bg-tinta text-fondo" : "hover:text-rojo"
            }`}
          >
            {filtro.texto}
          </Link>
        ))}
      </nav>

      {trabajos.length === 0 ? (
        <p className="py-16 text-center text-xl">Todavía no hay diseños de este estilo.</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {trabajos.map((trabajo, i) => (
            <li key={trabajo.id} className="text-center">
              {trabajo.fotos[0] && (
                <Image
                  src={trabajo.fotos[0].url}
                  alt={trabajo.titulo}
                  width={600}
                  height={720}
                  loading={i < 3 ? "eager" : "lazy"}
                  className={`mx-auto h-auto w-[210px] transition duration-300 hover:rotate-0 dark:bg-papel dark:p-4 ${giros[i % giros.length]}`}
                />
              )}
              <h3 className="mt-4 text-lg font-bold">{trabajo.titulo}</h3>
              <p>{trabajo.estilo.nombre}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}