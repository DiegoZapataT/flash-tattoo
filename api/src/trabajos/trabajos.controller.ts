import { Controller, Get, Query } from '@nestjs/common';
import { FiltrarTrabajosDto } from './dto/filtrar-trabajos.dto.js';
import { TrabajosService } from './trabajos.service.js';

@Controller('trabajos')
export class TrabajosController {
  constructor(private readonly trabajos: TrabajosService) {}

  @Get()
  listar(@Query() filtros: FiltrarTrabajosDto) {
    return this.trabajos.listarPublicados(filtros);
  }

  @Get('estilos')
  listarEstilos() {
    return this.trabajos.listarEstilos();
  }
}