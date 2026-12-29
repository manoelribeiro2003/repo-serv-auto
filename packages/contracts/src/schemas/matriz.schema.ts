import { z } from 'zod';

export const DepositoSchema = z
  .enum(['DEP. INTERNO', 'DEP. EXTERNO'])
  .meta({ id: 'UserRole' });
export type DepositoType = z.infer<typeof DepositoSchema>;

export const UnidadeSchema = z
  .enum(['SOBRAL', 'CRATO', 'FORTALEZA', 'FARROUPILHA'])
  .meta({ id: 'UserUnit' });
export type UnidadeType = z.infer<typeof UnidadeSchema>;

export const MatrizSchema = z
  .object({
    id: z.number().int().positive(),
    codModelo: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    codComponente: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    descModelo: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(100, 'Dado muito grande'),
    descComponente: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(100, 'Dado muito grande'),
    codGrupoMaquina: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    descGrupoMaquina: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(100, 'Dado muito grande'),
    codSeqProc: z.number().int().positive(),
    descProc: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    codNumeracao: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(10, 'Dado muito grande'),
    codFerramental: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(100, 'Dado muito grande'),
    codRefMatriz: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    qtdMatrizesDisp: z.number().int().positive(),
    qtdMatrizes: z.number().int().positive(),
    descTipoEstrutura: z
      .string()
      .trim()
      .min(1, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    codSolaBase: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    deposito: DepositoSchema,
    prateleira: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    box: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    gaveta: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    //injetora - MÁQ na planilha
    equipamento: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    unidade: UnidadeSchema,
    codNotaFical: z
      .string()
      .trim()
      .min(3, 'Dado muito curto')
      .max(50, 'Dado muito grande'),
    dtEmissao: z.iso.datetime(),
    dtChegada: z.iso.datetime(),
  })
  .meta({ id: 'Matriz' });
export type MatrizType = z.infer<typeof MatrizSchema>;

// Criação
export const CreateMatrizSchema = MatrizSchema.extend({}).meta({
  id: 'CreateMatriz',
});
export type CreateMatrizType = z.infer<typeof CreateMatrizSchema>;

// Atualização
export const UpdateMatrizSchema = MatrizSchema.partial().meta({
  id: 'UpdateMatriz',
});
export type UpdateMatrizType = z.infer<typeof UpdateMatrizSchema>;

// Resposta da API
export const MatrizResponseSchema = MatrizSchema.extend({}).meta({
  id: 'MatrizResponse',
});
export type MatrizResponseType = z.infer<typeof MatrizResponseSchema>;
