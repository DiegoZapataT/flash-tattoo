import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { PeticionPrivada } from './auth.guard.js';

// Entrega el id del tatuador que inició sesión. Usar junto a AuthGuard
export const TatuadorActual = createParamDecorator(
  (_: unknown, contexto: ExecutionContext) =>
    contexto.switchToHttp().getRequest<PeticionPrivada>().tatuadorId,
);