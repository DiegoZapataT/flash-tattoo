"use client";

import { useActionState } from "react";
import { enviarIdea, type EstadoIdea } from "@/app/acciones";

const inicial: EstadoIdea = { tipo: "inicial", mensaje: "" };

const campo =
  "mt-1.5 block min-h-12 w-full border-2 border-negro bg-papel px-3.5 py-3 font-normal text-negro focus:outline-3 focus:outline-offset-2 focus:outline-mostaza";

export default function FormularioIdea() {
  const [estado, accion, enviando] = useActionState(enviarIdea, inicial);

  if (estado.tipo === "enviada") {
    return (
      <p role="status" className="font-cartel text-3xl leading-tight text-balance">
        {estado.mensaje}
      </p>
    );
  }

  return (
    <form action={accion} className="space-y-5 font-semibold">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Tu nombre
          <input
            name="nombre"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={estado.valores?.nombre}
            className={campo}
          />
        </label>
        <label className="block">
          Correo o teléfono
          <input
            name="contacto"
            required
            maxLength={200}
            defaultValue={estado.valores?.contacto}
            className={campo}
          />
        </label>
      </div>

      <label className="block">
        Tu idea
        <textarea
          name="idea"
          rows={4}
          required
          maxLength={2000}
          defaultValue={estado.valores?.idea}
          className={campo}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Zona del cuerpo (opcional)
          <input
            name="zona"
            maxLength={100}
            defaultValue={estado.valores?.zona}
            className={campo}
          />
        </label>
        <label className="block">
          Tamaño en cm (opcional)
          <input
            name="tamano"
            type="number"
            min={1}
            max={200}
            defaultValue={estado.valores?.tamano}
            className={campo}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="min-h-13 cursor-pointer bg-mostaza px-7 font-cartel text-negro transition-colors hover:bg-crema disabled:cursor-wait disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Enviar mi idea"}
      </button>

      <p role="alert" className="min-h-6">
        {estado.mensaje}
      </p>
    </form>
  );
}