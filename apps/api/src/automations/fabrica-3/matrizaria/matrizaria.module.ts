import { Module } from '@nestjs/common';
import { MatrizariaService } from './matrizaria.service.js';
import { MatrizariaRouter } from './matrizaria.router.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizEntity } from './entities/matriz.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizEntity])],
  providers: [MatrizariaService, MatrizariaRouter],
})
export class MatrizariaModule {}
