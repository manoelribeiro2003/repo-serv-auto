import { z } from "zod";

export const DepositoSchema = z
  .enum(["DEP. INTERNO", "DEP. EXTERNO"])
  .meta({ id: "Deposito" });
export type DepositoType = z.infer<typeof DepositoSchema>;
