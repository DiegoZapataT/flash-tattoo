import { Body, Controller, Post } from '@nestjs/common';
import { CrearSolicitudDto } from './dto/crear-solicitud.dto.js';
import { SolicitudesService } from './solicitudes.service.js';

@Controller('solicitudes')
export class SolicitudesController {
  constructor(private readonly solicitudes: SolicitudesService) {}

  @Post()
  crear(@Body() datos: CrearSolicitudDto) {
    return this.solicitudes.crear(datos);
  }
}