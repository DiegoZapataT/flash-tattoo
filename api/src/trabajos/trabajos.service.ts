import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { FiltrarTrabajosDto } from './dto/filtrar-trabajos.dto.js';

@Injectable()
export class TrabajosService {
  constructor(private readonly prisma: PrismaService) {}

  listarPublicados({ estilo, tema }: FiltrarTrabajosDto) {
    return this.prisma.trabajo.findMany({
      where: {
        publicado: true,
        estilo: estilo
          ? { nombre: { equals: estilo, mode: 'insensitive' } }
          : undefined,
        temas: tema
          ? { some: { nombre: { equals: tema, mode: 'insensitive' } } }
          : undefined,
      },
      select: {
        id: true,
        titulo: true,
        descripcion: true,
        estilo: { select: { nombre: true } },
        temas: { select: { nombre: true } },
        fotos: { select: { url: true, tipo: true } },
      },
      orderBy: { creadoEn: 'desc' },
    });
  }

  async listarEstilos() {
    const estilos = await this.prisma.estilo.findMany({
      where: { trabajos: { some: { publicado: true } } },
      select: { nombre: true },
      orderBy: { nombre: 'asc' },
    });

    return estilos.map((estilo) => estilo.nombre);
  }
}