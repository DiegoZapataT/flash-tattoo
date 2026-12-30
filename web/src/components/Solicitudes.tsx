import { cambiarEstado } from "@/app/panel/acciones";
import { pedirPrivado } from "@/lib/session";

type Estado =
  | "NUEVA"
  | "EN_REVISION"
  | "EN_CONVERSACION"
  | "AGENDADA"
  | "FINALIZADA"
  | "RECHAZADA"
  | "CANCELADA";

type Solicitud = {
  id: number;
  nombre: string;
  correo: string | null;
  telefono: string | null;
  idea: string;
  zonaCuerpo: string | null;
  tamanoCm: number | null;
  estado: Estado;
  motivoRechazo: string | null;
  creadaEn: string;
  siguientes: Estado[];
};

const nombres: Record<Estado, string> = {
  NUEVA: "Nueva",
  EN_REVISION: "En revisión",
  EN_CONVERSACION: "En conversación",
  AGENDADA: "Agendada",
  FINALIZADA: "Finalizada",
  RECHAZADA: "Rechazada",
  CANCELADA: "Cancelada",
};

const botones: Record<Estado, string> = {
  NUEVA: "Nueva",
  EN_REVISION: "Revisar",
  EN_CONVERSACION: "Aceptar y conversar",
  AGENDADA: "Marcar como agendada",
  FINALIZADA: "Finalizar",
  RECHAZADA: "Rechazar",
  CANCELADA: "Cancelar",
};

const fecha = new Intl.DateTimeFormat("es-CL", {
  dateStyle: "medium",
  timeZone: "America/Santiago",
});

const boton =
  "min-h-11 cursor-pointer border-2 border-tinta px-4 font-semibold hover:bg-tinta hover:text-fondo";

function Tarjeta({ solicitud }: { solicitud: Solicitud }) {
  const { id, siguientes } = solicitud;
  const avances = siguientes.filter((estado) => estado !== "RECHAZADA");
  const detalles = [
    solicitud.zonaCuerpo,
    solicitud.tamanoCm && `${solicitud.tamanoCm} cm`,
    fecha.format(new Date(solicitud.creadaEn)),
  ].filter(Boolean);

  return (
    <li className="border-t-2 border-tinta py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl font-bold">{solicitud.nombre}</h2>
        <strong className="text-rojo">{nombres[solicitud.estado]}</strong>
      </div>

      <p>{detalles.join(", ")}</p>
      <p className="my-4 max-w-[65ch] text-lg break-words whitespace-pre-line">{solicitud.idea}</p>

      <p className="flex flex-wrap gap-x-6 underline underline-offset-4">
        {solicitud.correo && <a href={`mailto:${solicitud.correo}`}>{solicitud.correo}</a>}
        {solicitud.telefono && (
          <a href={`tel:${solicitud.telefono.replaceAll(" ", "")}`}>{solicitud.telefono}</a>
        )}
      </p>

      {solicitud.motivoRechazo && (
        <p className="mt-4">
          <strong>Motivo:</strong> {solicitud.motivoRechazo}
        </p>
      )}

      {siguientes.length > 0 && (
        <div className="mt-6 flex flex-wrap items-start gap-3">
          {avances.map((estado) => (
            <form key={estado} action={cambiarEstado}>
              <input type="hidden" name="id" value={id} />
              <button name="estado" value={estado} className={boton}>
                {botones[estado]}
              </button>
            </form>
          ))}

          {siguientes.includes("RECHAZADA") && (
            <details className="max-w-full">
              <summary className={`${boton} flex w-fit items-center`}>Rechazar</summary>
              <form action={cambiarEstado} className="mt-3 w-80 max-w-full">
                <input type="hidden" name="id" value={id} />
                <label className="font-semibold">
                  Motivo (opcional)
                  <textarea
                    name="motivo"
                    rows={3}
                    maxLength={500}
                    className="mt-1.5 block w-full border-2 border-tinta bg-transparent p-3 font-normal"
                  />
                </label>
                <button name="estado" value="RECHAZADA" className={`${boton} mt-3`}>
                  Confirmar rechazo
                </button>
              </form>
            </details>
          )}
        </div>
      )}
    </li>
  );
}

export default async function Solicitudes() {
  const respuesta = await pedirPrivado("/solicitudes");
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);

  const solicitudes: Solicitud[] = await respuesta.json();

  if (solicitudes.length === 0) {
    return <p className="py-16 text-xl">Todavía no llegan solicitudes.</p>;
  }

  return (
    <ul className="border-b-2 border-tinta">
      {solicitudes.map((solicitud) => (
        <Tarjeta key={solicitud.id} solicitud={solicitud} />
      ))}
    </ul>
  );
}