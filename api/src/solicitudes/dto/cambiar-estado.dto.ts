import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { EstadoSolicitud } from '../../generated/prisma/enums.js';

export class CambiarEstadoDto {
  @IsEnum(EstadoSolicitud, { message: 'Ese estado no existe' })
  estado: EstadoSolicitud;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  motivo?: string;
}