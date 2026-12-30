import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "sesion";

export async function guardarSesion(token: string) {
  const galletas = await cookies();

  galletas.set(COOKIE, token, {
    httpOnly: true, // JavaScript del navegador no puede leerla
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 horas, igual que el token
  });
}

export async function borrarSesion() {
  (await cookies()).delete(COOKIE);
}

// Llama a la API como el tatuador. Sin sesión válida, lo manda a entrar
export async function pedirPrivado(ruta: string, opciones: RequestInit = {}) {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) redirect("/panel/entrar");

  const respuesta = await fetch(`${process.env.API_URL}${ruta}`, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (respuesta.status === 401) redirect("/panel/entrar");
  return respuesta;
}