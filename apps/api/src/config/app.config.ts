import { registerAs } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EnvSchema } from './env.schema.js';

export default registerAs('app', () => {
  const result = EnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV ?? 'development',
    ...process.env,
  });

  if (!result.success) {
    console.error('\nErro nas variáveis de ambiente:\n');

    for (const issue of result.error.issues) {
      console.error(`- ${issue.path.join('.')}: ${issue.message}`);
    }

    throw new Error('Configuração de ambiente inválida');
  }

  const env = result.data;

  let database: TypeOrmModuleOptions;

  if (env.NODE_ENV === 'production') {
    database = {
      type: 'postgres',
      host: env.DATABASE_HOST,
      port: env.DATABASE_PORT,
      username: env.DATABASE_USER,
      password: env.DATABASE_PASSWORD,
      database: env.DATABASE_NAME,
      autoLoadEntities: true,
      synchronize: false,
    };
  } else {
    database = {
      type: 'better-sqlite3',
      database: env.DATABASE_SQLITE_PATH,
      autoLoadEntities: true,
      synchronize: true,
    };
  }

  return {
    environment: env.NODE_ENV,
    database,
  };
});
