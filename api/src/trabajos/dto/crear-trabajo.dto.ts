import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';

const Recortar = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

export class CrearTrabajoDto {
  @Recortar()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  titulo: string;

  @Recortar()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  estilo: string;

  // Solo acepta fotos guardadas en Vercel Blob
  @IsUrl(
    {
      protocols: ['https'],
      host_whitelist: [/\.public\.blob\.vercel-storage\.com$/],
    },
    { message: 'La foto no es válida' },
  )
  foto: string;

  @IsBoolean()
  publicado: boolean;
}