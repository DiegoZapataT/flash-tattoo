export type Trabajo = {
  id: number;
  titulo: string;
  descripcion: string | null;
  estilo: { nombre: string };
  temas: { nombre: string }[];
  fotos: { url: string; tipo: "DISENO" | "RESULTADO" }[];
};

async function pedir<T>(ruta: string): Promise<T> {
  const respuesta = await fetch(`${process.env.API_URL}${ruta}`);

  if (!respuesta.ok) {
    throw new Error(`La API respondió ${respuesta.status} en ${ruta}`);
  }

  return respuesta.json();
}

export function obtenerTrabajos(estilo?: string) {
  const filtro = estilo ? `?estilo=${encodeURIComponent(estilo)}` : "";
  return pedir<Trabajo[]>(`/trabajos${filtro}`);
}

export function obtenerEstilos() {
  return pedir<string[]>("/trabajos/estilos");
}