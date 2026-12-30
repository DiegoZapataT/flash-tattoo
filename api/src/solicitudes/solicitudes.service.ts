import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CrearSolicitudDto } from './dto/crear-solicitud.dto.js';

@Injectable()
export class SolicitudesService {
  constructor(private readonly prisma: PrismaService) {}

  async crear(datos: CrearSolicitudDto) {
    if (!datos.correo && !datos.telefono) {
      throw new BadRequestException('Deja un correo o un teléfono');
    }

    return this.prisma.solicitud.create({
      data: datos,
      select: { id: true, estado: true, creadaEn: true },
    });
  }

  listar() {
    return this.prisma.solicitud.findMany({
      orderBy: { creadaEn: 'desc' },
    });
  }
}