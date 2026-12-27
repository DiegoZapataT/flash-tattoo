import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { SolicitudesService } from './solicitudes.service.js';

describe('SolicitudesService', () => {
  const crearEnBase = vi.fn();
  let service: SolicitudesService;

  beforeEach(async () => {
    crearEnBase.mockReset();
    crearEnBase.mockResolvedValue({ id: 1, estado: 'NUEVA' });

    const modulo = await Test.createTestingModule({
      providers: [
        SolicitudesService,
        {
          provide: PrismaService,
          useValue: { solicitud: { create: crearEnBase } },
        },
      ],
    }).compile();

    service = modulo.get(SolicitudesService);
  });

  it('guarda una solicitud que solo tiene teléfono', async () => {
    const resultado = await service.crear({
      nombre: 'Ana',
      telefono: '+56 912345678',
      idea: 'Una rosa',
    });

    expect(resultado.estado).toBe('NUEVA');
    expect(crearEnBase).toHaveBeenCalledOnce();
  });

  it('rechaza una solicitud sin correo ni teléfono', async () => {
    await expect(
      service.crear({ nombre: 'Ana', idea: 'Una rosa' }),
    ).rejects.toThrow(BadRequestException);

    expect(crearEnBase).not.toHaveBeenCalled();
  });
});