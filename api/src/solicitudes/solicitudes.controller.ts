import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CrearSolicitudDto } from './dto/crear-solicitud.dto.js';
import { SolicitudesService } from './solicitudes.service.js';

@Controller('solicitudes')
export class SolicitudesController {
  constructor(private readonly solicitudes: SolicitudesService) {}

  @Post()
  crear(@Body() datos: CrearSolicitudDto) {
    return this.solicitudes.crear(datos);
  }

  @Get()
  @UseGuards(AuthGuard)
  listar() {
    return this.solicitudes.listar();
  }
}