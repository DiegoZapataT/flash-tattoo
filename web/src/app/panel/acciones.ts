"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { borrarSesion, guardarSesion, pedirPrivado } from "@/lib/session";

export async function entrar(_anterior: string, datos: FormData) {
  let respuesta: Response;

  try {
    respuesta = await fetch(`${process.env.API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        correo: datos.get("correo"),
        clave: datos.get("clave"),
      }),
    });
  } catch (error) {
    console.error(error);
    return "No pudimos conectarnos. Prueba de nuevo en unos minutos.";
  }

  if (!respuesta.ok) return "Correo o clave incorrectos.";

  const { token } = await respuesta.json();
  await guardarSesion(token);
  redirect("/panel");
}

export async function salir() {
  await borrarSesion();
  redirect("/panel/entrar");
}

export async function cambiarEstado(datos: FormData) {
  const id = Number(datos.get("id"));
  const motivo = String(datos.get("motivo") ?? "").trim();

  const respuesta = await pedirPrivado(`/solicitudes/${id}/estado`, {
    method: "PATCH",
    body: JSON.stringify({
      estado: datos.get("estado"),
      motivo: motivo || undefined,
    }),
  });

  // 409: ya cambió en otra pestaña. Basta con mostrar la lista al día
  if (!respuesta.ok && respuesta.status !== 409) {
    throw new Error(`La API respondió ${respuesta.status}`);
  }

  revalidatePath("/panel");
}