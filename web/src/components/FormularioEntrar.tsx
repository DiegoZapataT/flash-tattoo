"use client";

import { useActionState } from "react";
import { entrar } from "@/app/panel/acciones";

const campo =
  "mt-1.5 block min-h-12 w-full border-2 border-tinta bg-transparent px-3.5 font-normal focus:outline-3 focus:outline-offset-2 focus:outline-rojo";

export default function FormularioEntrar() {
  const [error, accion, entrando] = useActionState(entrar, "");

  return (
    <form action={accion} className="space-y-5 font-semibold">
      <label className="block">
        Correo
        <input name="correo" type="email" autoComplete="username" required className={campo} />
      </label>
      <label className="block">
        Clave
        <input
          name="clave"
          type="password"
          autoComplete="current-password"
          required
          className={campo}
        />
      </label>
      <button
        type="submit"
        disabled={entrando}
        className="min-h-12 w-full cursor-pointer bg-tinta font-cartel text-fondo disabled:opacity-60"
      >
        {entrando ? "Entrando…" : "Entrar"}
      </button>
      <p role="alert" className="min-h-6 text-rojo">
        {error}
      </p>
    </form>
  );
}