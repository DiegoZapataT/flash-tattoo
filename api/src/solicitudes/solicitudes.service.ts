import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CambiarEstadoDto } from './dto/cambiar-estado.dto.js';
import { CrearSolicitudDto } from './dto/crear-solicitud.dto.js';
import { transiciones } from './transiciones.js';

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

  async listar() {
    const solicitudes = await this.prisma.solicitud.findMany({
      orderBy: { creadaEn: 'desc' },
    });

    return solicitudes.map((solicitud) => ({
      ...solicitud,
      siguientes: transiciones[solicitud.estado],
    }));
  }

  async cambiarEstado(id: number, { estado, motivo }: CambiarEstadoDto) {
    const solicitud = await this.prisma.solicitud.findUnique({
      where: { id },
    });

    if (!solicitud) {
      throw new NotFoundException('No existe esa solicitud');
    }

    if (!transiciones[solicitud.estado].includes(estado)) {
      throw new ConflictException(
        `No se puede pasar de ${solicitud.estado} a ${estado}`,
      );
    }

    return this.prisma.solicitud.update({
      where: { id },
      data: {
        estado,
        motivoRechazo: estado === 'RECHAZADA' ? motivo : undefined,
      },
    });
  }
}