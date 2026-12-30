import { Router, Query, Mutation, Input } from 'nestjs-trpc';
import { z } from 'zod';
import { MatrizariaService } from './matrizaria.service.js';
import {
  CreateMatrizSchema,
  MatrizResponseSchema,
  UpdateMatrizSchema,
  type UpdateMatrizType,
} from '@repo/contracts/schemas';

const CodModeloSchema = z.string().min(1);

@Router({ alias: 'matrizaria' })
export class MatrizariaRouter {
  constructor(private readonly matrizariaService: MatrizariaService) {}

  @Query({
    input: z.object({
      id: z.number().int().positive(),
    }),
    output: MatrizResponseSchema,
  })
  getById(@Input('id') id: number) {
    return this.matrizariaService.findOneById(id);
  }

  @Query({
    input: z.object({
      id: z.number().int().positive(),
    }),
    output: MatrizResponseSchema,
  })
  getByCodFerramental(@Input('codFerramental') id: string) {
    return this.matrizariaService.findOneByCodFerramental(id);
  }

  @Query({
    output: z.array(MatrizResponseSchema),
  })
  getAll() {
    return this.matrizariaService.findAll();
  }

  @Query({
    input: z.object({
      codModelo: CodModeloSchema,
    }),
    output: z.array(MatrizResponseSchema),
  })
  getAllByProduto(@Input('produto') produto: string) {
    return this.matrizariaService.findAllByProduto(produto);
  }

  @Mutation({
    input: CreateMatrizSchema,
    output: MatrizResponseSchema,
  })
  create() {
    return this.matrizariaService.create();
  }

  @Mutation({
    input: z.object({
      id: z.number().int().positive(),
      data: UpdateMatrizSchema,
    }),
    output: MatrizResponseSchema,
  })
  update(@Input('id') id: number, @Input('data') data: UpdateMatrizType) {
    return this.matrizariaService.update(id, data);
  }

  @Mutation({
    input: z.number().int().positive(),
    output: z.boolean(),
  })
  delete(@Input('id') id: number) {
    return this.matrizariaService.remove(id);
  }
}
