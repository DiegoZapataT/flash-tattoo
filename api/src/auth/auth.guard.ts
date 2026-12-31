import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
export type PeticionPrivada = Request & { tatuadorId: number };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(contexto: ExecutionContext) {
    const peticion = contexto.switchToHttp().getRequest<PeticionPrivada>();
    const [tipo, token] = peticion.headers.authorization?.split(' ') ?? [];

    if (tipo !== 'Bearer' || !token) {
      throw new UnauthorizedException('Inicia sesión para continuar');
    }

    try {
      const { sub } = await this.jwt.verifyAsync<{ sub: number }>(token);
      peticion.tatuadorId = sub;
      return true;
    } catch {
      throw new UnauthorizedException('Tu sesión no es válida o venció');
    }
  }
}