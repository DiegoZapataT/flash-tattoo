import { Module } from '@nestjs/common';
import { TrabajosController } from './trabajos.controller.js';
import { TrabajosService } from './trabajos.service.js';

@Module({
  controllers: [TrabajosController],
  providers: [TrabajosService],
})
export class TrabajosModule {}