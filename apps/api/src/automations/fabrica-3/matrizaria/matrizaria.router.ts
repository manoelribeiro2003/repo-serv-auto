import { Router, Query, Mutation, Input } from 'nestjs-trpc';
import { z } from 'zod';
import { MatrizariaService } from './matrizaria.service.js';
import { MatrizResponseSchema } from '@repo/contracts/schemas';

const IdSchema = z.number().int().positive();

const CodModeloSchema = z.string().min(1);

@Router({ alias: 'matrizaria' })
export class MatrizariaRouter {
  constructor(private readonly matrizariaService: MatrizariaService) {}

  @Query({
    input: z.object({
      id: IdSchema,
    }),
    output: MatrizResponseSchema,
  })
  getById(@Input('id') id: number) {
    return this.matrizariaService.findOneById(id);
  }

  @Query({
    input: z.object({
      id: IdSchema,
    }),
    output: MatrizResponseSchema,
  })
  getByCodMatriz(@Input('codMatriz') id: string) {
    return this.matrizariaService.findOneByCodMatriz(id);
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
  getAllByCodModelo(@Input('codModelo') codModelo: string) {
    return this.matrizariaService.findAllByCodModelo(codModelo);
  }

  @Mutation({
    output: MatrizResponseSchema,
  })
  create() {
    return this.matrizariaService.create();
  }

  @Mutation({
    input: z.object({
      id: IdSchema,
    }),
    output: MatrizResponseSchema,
  })
  update(@Input('id') id: number) {
    return this.matrizariaService.update(id);
  }

  @Mutation({
    input: z.object({
      id: IdSchema,
    }),
    output: z.boolean(),
  })
  delete(@Input('id') id: number) {
    return this.matrizariaService.remove(id);
  }

  @Mutation({
    output: z.object({
      total: z.number(),
      importados: z.number(),
    }),
  })
  atualizarBaseGeral() {
    return this.matrizariaService.importar();
  }
}
