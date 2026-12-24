import { z } from "zod";

export const DateTimeSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, {
    message: "Formato de data inválido. Use YYYY-MM-DD HH:mm:ss",
  })
  .refine(
    (value) =>
      z.iso.datetime({ local: true }).safeParse(value.replace(" ", "T"))
        .success,
    { message: "Data ou horário inválido" },
  );
