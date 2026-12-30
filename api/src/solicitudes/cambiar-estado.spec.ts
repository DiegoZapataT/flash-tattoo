import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { SolicitudesService } from './solicitudes.service.js';

describe('cambiarEstado', () => {
  const buscar = vi.fn();
  const actualizar = vi.fn();
  let service: SolicitudesService;

  beforeEach(async () => {
    buscar.mockReset();
    actualizar.mockReset();

    const modulo = await Test.createTestingModule({
      providers: [
        SolicitudesService,
        {
          provide: PrismaService,
          useValue: { solicitud: { findUnique: buscar, update: actualizar } },
        },
      ],
    }).compile();

    service = modulo.get(SolicitudesService);
  });

  it('guarda el motivo al rechazar', async () => {
    buscar.mockResolvedValue({ id: 1, estado: 'EN_REVISION' });

    await service.cambiarEstado(1, {
      estado: 'RECHAZADA',
      motivo: 'No hago ese estilo',
    });

    expect(actualizar).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { estado: 'RECHAZADA', motivoRechazo: 'No hago ese estilo' },
    });
  });

  it('no permite finalizar una solicitud rechazada', async () => {
    buscar.mockResolvedValue({ id: 1, estado: 'RECHAZADA' });

    await expect(
      service.cambiarEstado(1, { estado: 'FINALIZADA' }),
    ).rejects.toThrow(ConflictException);

    expect(actualizar).not.toHaveBeenCalled();
  });

  it('avisa si la solicitud no existe', async () => {
    buscar.mockResolvedValue(null);

    await expect(
      service.cambiarEstado(99, { estado: 'EN_REVISION' }),
    ).rejects.toThrow(NotFoundException);
  });
});