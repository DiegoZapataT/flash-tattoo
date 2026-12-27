import {
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CrearSolicitudDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo no es válido' })
  correo?: string;

  @IsOptional()
  @Matches(/^\+?[0-9 ]{8,15}$/, { message: 'El teléfono no es válido' })
  telefono?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  idea: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  tamanoCm?: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  zonaCuerpo?: string;

  @IsOptional()
  @IsBoolean()
  aColor?: boolean;
}