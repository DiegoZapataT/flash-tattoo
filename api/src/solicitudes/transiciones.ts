import { EstadoSolicitud } from '../generated/prisma/enums.js';

// Desde cada estado, a cuáles se puede pasar
export const transiciones: Record<EstadoSolicitud, EstadoSolicitud[]> = {
  NUEVA: ['EN_REVISION', 'RECHAZADA', 'CANCELADA'],
  EN_REVISION: ['EN_CONVERSACION', 'RECHAZADA', 'CANCELADA'],
  EN_CONVERSACION: ['AGENDADA', 'RECHAZADA', 'CANCELADA'],
  AGENDADA: ['FINALIZADA', 'CANCELADA'],
  FINALIZADA: [],
  RECHAZADA: [],
  CANCELADA: [],
};