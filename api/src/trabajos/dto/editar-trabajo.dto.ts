import { PartialType } from '@nestjs/mapped-types';
import { CrearTrabajoDto } from './crear-trabajo.dto.js';

// Los mismos campos y reglas que al crear, pero todos opcionales
export class EditarTrabajoDto extends PartialType(CrearTrabajoDto, {
  skipNullProperties: false,
}) {}