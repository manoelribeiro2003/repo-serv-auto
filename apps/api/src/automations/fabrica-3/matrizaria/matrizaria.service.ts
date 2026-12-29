import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { ConfigType } from '@nestjs/config';
import { Repository } from 'typeorm';
import { resolve } from 'node:path';

import appConfig from '../../../config/app.config.js';
import { MatrizEntity } from './entities/matriz.entity.js';
import { lerPlanilha } from '../../../utils/ler-planilha.js';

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

  async findOneByCodMatriz(id: string) {}

  async findAll() {}

  async findAllByCodModelo(codModelo: string) {}

  async update(id: number) {}

  async remove(id: number) {}

  async importar() {
    const colunasBaseGeral = [
      'Modelo',
      'Descrição do Modelo',
      'Produto',
      'Descrição do componente',
      'Grupo Maq',
      'Descrição Grupo Máquina',
      'Seq. Proc.',
      'Processo',
      'Numeração',
      'Ferramental',
      'Ref Matriz',
      'Unid Ferramental',
      'Disp Matrizes',
      'Qtd Matrizes',
      'Tipo de Estrutura',
      'Linha Painel',
      'Calendário',
      'Sola Base',
    ] as const;

    const { baseGeral } = this.config.planilhas;

    const caminhoBaseGeral = resolve(baseGeral);

    console.log('[Importação] Iniciando leitura da planilha...');

    const linhas = await lerPlanilha(
      caminhoBaseGeral,
      'BASE_GERAL',
      colunasBaseGeral,
    );

    console.log(`[Importação] Linhas lidas: ${linhas.length}`);

    const matrizes = linhas
      .map((linha) => ({
        codMatriz: Number(linha.),
        codModelo: String(linha['Modelo'] ?? ''),
        descricao: String(linha['Descrição do componente'] ?? ''),
      }))

      .filter((matriz) => matriz.codModelo.trim() !== '');

    console.log(`[Importação] Matrizes processadas: ${matrizes.length}`);
    console.log('[Importação] Iniciando inserção no banco...');

    if (matrizes.length > 0) {
      await this.matrizRepository.insert(matrizes);
    }

    console.log('[Importação] Inserção concluída.');

    return {
      total: linhas.length,
      importados: matrizes.length,
    };
  }
}
