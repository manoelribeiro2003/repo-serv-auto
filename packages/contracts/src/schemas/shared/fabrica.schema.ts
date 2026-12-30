import { z } from "zod";

export const FabricaSchema = z
  .enum([
    "1014",
    "1015",
    "7001",
    "7002",
    "7003",
    "7101",
    "7501",
    "7502",
    "7503",
    "7504",
    "7505",
    "7506",
    "7507",
    "7508",
  ])
  .meta({ id: "Fabrica" });
export type FabricaType = z.infer<typeof FabricaSchema>;
