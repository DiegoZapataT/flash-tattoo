import { IsOptional, IsString, MaxLength } from 'class-validator';

export class FiltrarTrabajosDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  estilo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  tema?: string;
}