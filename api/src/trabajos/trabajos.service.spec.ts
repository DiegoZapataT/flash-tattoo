import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { TrabajosService } from './trabajos.service.js';

describe('TrabajosService', () => {
  const trabajo = { create: vi.fn(), findFirst: vi.fn(), update: vi.fn() };
  const estilo = { create: vi.fn(), findFirst: vi.fn() };
  let service: TrabajosService;

  const datos = {
    titulo: 'Serpiente',
    estilo: 'Blackwork',
    foto: 'https://x.public.blob.vercel-storage.com/serpiente.png',
    publicado: true,
  };

  beforeEach(async () => {
    vi.resetAllMocks();

    const modulo = await Test.createTestingModule({
      providers: [
        TrabajosService,
        { provide: PrismaService, useValue: { trabajo, estilo } },
      ],
    }).compile();

    service = modulo.get(TrabajosService);
  });

  it('crea el diseño a nombre del tatuador que inició sesión', async () => {
    estilo.findFirst.mockResolvedValue({ id: 3 });

    await service.crear(7, datos);

    expect(trabajo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ tatuadorId: 7, estiloId: 3 }),
      }),
    );
    expect(estilo.create).not.toHaveBeenCalled();
  });

  it('crea el estilo si todavía no existe', async () => {
    estilo.findFirst.mockResolvedValue(null);
    estilo.create.mockResolvedValue({ id: 9 });

    await service.crear(7, { ...datos, estilo: 'Puntillismo' });

    expect(estilo.create).toHaveBeenCalledWith({
      data: { nombre: 'Puntillismo' },
    });
  });

  it('no deja editar el diseño de otro tatuador', async () => {
    trabajo.findFirst.mockResolvedValue(null);

    await expect(service.editar(7, 1, { titulo: 'Mío' })).rejects.toThrow(
      NotFoundException,
    );

    expect(trabajo.findFirst).toHaveBeenCalledWith({
      where: { id: 1, tatuadorId: 7 },
    });
    expect(trabajo.update).not.toHaveBeenCalled();
  });
});