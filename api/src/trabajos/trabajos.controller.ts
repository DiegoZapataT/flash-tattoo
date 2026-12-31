import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { TatuadorActual } from '../auth/tatuador-actual.js';
import { CrearTrabajoDto } from './dto/crear-trabajo.dto.js';
import { EditarTrabajoDto } from './dto/editar-trabajo.dto.js';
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

  @Get('mios')
  @UseGuards(AuthGuard)
  listarMios(@TatuadorActual() tatuadorId: number) {
    return this.trabajos.listarMios(tatuadorId);
  }

  @Post()
  @UseGuards(AuthGuard)
  crear(@TatuadorActual() tatuadorId: number, @Body() datos: CrearTrabajoDto) {
    return this.trabajos.crear(tatuadorId, datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  editar(
    @TatuadorActual() tatuadorId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: EditarTrabajoDto,
  ) {
    return this.trabajos.editar(tatuadorId, id, datos);
  }
}