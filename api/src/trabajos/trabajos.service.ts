import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CrearTrabajoDto } from './dto/crear-trabajo.dto.js';
import { EditarTrabajoDto } from './dto/editar-trabajo.dto.js';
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

  // Todos los del tatuador, incluidos los ocultos
  listarMios(tatuadorId: number) {
    return this.prisma.trabajo.findMany({
      where: { tatuadorId },
      select: {
        id: true,
        titulo: true,
        publicado: true,
        estilo: { select: { nombre: true } },
        fotos: { select: { url: true, tipo: true } },
      },
      orderBy: { creadoEn: 'desc' },
    });
  }

  async crear(
    tatuadorId: number,
    { titulo, estilo, foto, publicado }: CrearTrabajoDto,
  ) {
    return this.prisma.trabajo.create({
      data: {
        titulo,
        publicado,
        tatuadorId,
        estiloId: await this.obtenerEstiloId(estilo),
        fotos: { create: { url: foto, tipo: 'DISENO' } },
      },
      select: { id: true },
    });
  }

  async editar(
    tatuadorId: number,
    id: number,
    { titulo, estilo, foto, publicado }: EditarTrabajoDto,
  ) {
    // Buscar por ambos evita que alguien edite diseños ajenos
    const trabajo = await this.prisma.trabajo.findFirst({
      where: { id, tatuadorId },
    });
    if (!trabajo) throw new NotFoundException('Ese diseño no existe');

    return this.prisma.trabajo.update({
      where: { id },
      data: {
        titulo,
        publicado,
        estiloId: estilo ? await this.obtenerEstiloId(estilo) : undefined,
        fotos: foto
          ? {
              deleteMany: { tipo: 'DISENO' },
              create: { url: foto, tipo: 'DISENO' },
            }
          : undefined,
      },
      select: { id: true },
    });
  }

  // "blackwork" y "Blackwork" son el mismo estilo. Si no existe, lo crea
  private async obtenerEstiloId(nombre: string) {
    const existente = await this.prisma.estilo.findFirst({
      where: { nombre: { equals: nombre, mode: 'insensitive' } },
    });
    if (existente) return existente.id;

    return (await this.prisma.estilo.create({ data: { nombre } })).id;
  }
}