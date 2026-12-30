import { z } from "zod";
import { DepositoSchema } from "./deposito.schema.js";
import { FabricaSchema } from "../shared/fabrica.schema.js";

const Texto10 = z
  .string()
  .trim()
  .min(2, "Dado muito curto")
  .max(10, "Dado muito grande");
const Texto50 = z
  .string()
  .trim()
  .min(2, "Dado muito curto")
  .max(50, "Dado muito grande");
const Texto100 = z
  .string()
  .trim()
  .min(2, "Dado muito curto")
  .max(100, "Dado muito grande");

const IntPositivo = z.number().int().positive();

export const MatrizSchema = z
  .object({
    id: z.number().int().positive(),
    gpFerramental: Texto50,
    codFerramental: Texto50,
    descFerramental: Texto50,
    quantidade: IntPositivo,
    ativo: z.boolean(),
    refMatriz: Texto50.nullable(),
    fabrica: FabricaSchema,
    gpMaquina: Texto50.nullable(),
    produto: Texto50,
    descProduto: Texto100,
    tamanho: Texto10,
    notaFiscal: Texto50.nullable(),
    dtEmissao: z.iso.datetime().nullable(),
    dtChegada: z.iso.datetime().nullable(),
    deposito: DepositoSchema.nullable(),
    prateleira: Texto50.nullable(),
    box: Texto50.nullable(),
    gaveta: Texto50.nullable(),
    injetora: Texto10.nullable(),
  })
  .meta({ id: "Matriz" });
export type MatrizType = z.infer<typeof MatrizSchema>;

// Criação
export const CreateMatrizSchema = MatrizSchema.extend({}).meta({
  id: "CreateMatriz",
});
export type CreateMatrizType = z.infer<typeof CreateMatrizSchema>;

// Atualização
export const UpdateMatrizSchema = MatrizSchema.partial().meta({
  id: "UpdateMatriz",
});
export type UpdateMatrizType = z.infer<typeof UpdateMatrizSchema>;

// Resposta da API
export const MatrizResponseSchema = MatrizSchema.extend({}).meta({
  id: "MatrizResponse",
});
export type MatrizResponseType = z.infer<typeof MatrizResponseSchema>;
