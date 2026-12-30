import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { ConfigType } from '@nestjs/config';
import { Repository } from 'typeorm';
import { resolve } from 'node:path';

import appConfig from '../../../config/app.config.js';
import { MatrizEntity } from './entities/matriz.entity.js';
import { lerPlanilha } from '../../../utils/ler-planilha.js';
import { type UpdateMatrizType } from '@repo/contracts/schemas';

@Injectable()
export class MatrizariaService {
  constructor(
    @InjectRepository(MatrizEntity)
    private readonly matrizRepository: Repository<MatrizEntity>,

    @Inject(appConfig.KEY)
    private readonly config: ConfigType<typeof appConfig>,
  ) {}

  private toResponse() {}

  async create() {}

  async findOneById(id: number) {}

  async findOneByCodFerramental(codFerramental: string) {}

  async findAll() {}

  async findAllByProduto(produto: string) {}

  async update(id: number, data: UpdateMatrizType) {}

  async remove(id: number) {}
}
