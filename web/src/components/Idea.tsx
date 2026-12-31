import FormularioIdea from "./FormularioIdea";

export default function Idea() {
  return (
    <section
      id="idea"
      className="mx-auto mt-6 grid max-w-[1232px] gap-10 bg-verde px-5 py-16 text-crema sm:px-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16"
    >
      <div>
        <h2 className="font-cartel text-[clamp(38px,5vw,60px)] leading-none">
          ¿Qué te quieres tatuar?
        </h2>
        <p className="mt-4 max-w-[380px] text-xl">
          No necesitas tener el dibujo listo. Con una idea ya podemos partir.
        </p>
        <p className="mt-4 max-w-[380px]">
          Esto es una demostración: no uses datos personales reales.
        </p>
      </div>

      <FormularioIdea />
    </section>
  );
}