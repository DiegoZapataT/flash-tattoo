import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async iniciarSesion({ correo, clave }: LoginDto) {
    const tatuador = await this.prisma.tatuador.findUnique({
      where: { correo },
    });

    // Mismo mensaje en ambos casos, para no revelar qué correos existen
    if (!tatuador || !(await argon2.verify(tatuador.claveHash, clave))) {
      throw new UnauthorizedException('Correo o clave incorrectos');
    }

    return { token: await this.jwt.signAsync({ sub: tatuador.id }) };
  }
}