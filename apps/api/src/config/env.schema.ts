import { z } from 'zod';

const sqliteSchema = z.object({
  DATABASE_SQLITE_PATH: z.string().min(1),
});

const postgresSchema = z.object({
  DATABASE_HOST: z.string().min(1),
  DATABASE_PORT: z.coerce.number().int().positive().default(5432),
  DATABASE_USER: z.string().min(1),
  DATABASE_PASSWORD: z.string().min(1),
  DATABASE_NAME: z.string().min(1),
});

export const EnvSchema = z.discriminatedUnion('NODE_ENV', [
  sqliteSchema.extend({
    NODE_ENV: z.literal('development'),
  }),

  sqliteSchema.extend({
    NODE_ENV: z.literal('test'),
  }),

  postgresSchema.extend({
    NODE_ENV: z.literal('production'),
  }),
]);

export type Env = z.infer<typeof EnvSchema>;
