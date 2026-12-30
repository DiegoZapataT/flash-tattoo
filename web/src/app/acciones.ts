"use server";

export type EstadoIdea = {
  tipo: "inicial" | "error" | "enviada";
  mensaje: string;
  valores?: Record<"nombre" | "contacto" | "idea" | "zona" | "tamano", string>;
};

export async function enviarIdea(
  _anterior: EstadoIdea,
  datos: FormData,
): Promise<EstadoIdea> {
  const leer = (campo: string) => String(datos.get(campo) ?? "").trim();

  const valores = {
    nombre: leer("nombre"),
    contacto: leer("contacto"),
    idea: leer("idea"),
    zona: leer("zona"),
    tamano: leer("tamano"),
  };

  // Un solo campo para la persona, dos para la API
  const esCorreo = valores.contacto.includes("@");

  const solicitud = {
    nombre: valores.nombre,
    correo: esCorreo ? valores.contacto : undefined,
    telefono: esCorreo ? undefined : valores.contacto || undefined,
    idea: valores.idea,
    zonaCuerpo: valores.zona || undefined,
    tamanoCm: valores.tamano ? Number(valores.tamano) : undefined,
  };

  try {
    const respuesta = await fetch(`${process.env.API_URL}/solicitudes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(solicitud),
    });

    if (respuesta.status === 400) {
      return {
        tipo: "error",
        mensaje: "Revisa los datos. El contacto debe ser un correo o un teléfono válido.",
        valores,
      };
    }

    if (!respuesta.ok) {
      throw new Error(`La API respondió ${respuesta.status}`);
    }
  } catch (error) {
    console.error(error);
    return {
      tipo: "error",
      mensaje: "No pudimos enviar tu idea. Prueba de nuevo en unos minutos.",
      valores,
    };
  }

  return {
    tipo: "enviada",
    mensaje: `¡Gracias, ${valores.nombre}! Voy a revisar tu idea y te escribo.`,
  };
}