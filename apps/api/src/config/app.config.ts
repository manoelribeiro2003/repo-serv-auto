import { registerAs } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EnvSchema } from './env.schema.js';

export default registerAs('app', () => {
  const result = EnvSchema.safeParse(process.env);

  if (!result.success) {
    console.error('\nErro nas variáveis de ambiente:\n');

    for (const issue of result.error.issues) {
      console.error(`- ${issue.path.join('.')}: ${issue.message}`);
    }

    throw new Error('Configuração de ambiente inválida');
  }

  const env = result.data;

  const database: TypeOrmModuleOptions = {
    type: 'postgres',
    host: env.DATABASE_HOST,
    port: env.DATABASE_PORT,
    username: env.DATABASE_USER,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE_NAME,
    autoLoadEntities: true,
    synchronize: env.NODE_ENV === 'development',
  };

  return {
    environment: env.NODE_ENV,
    database,
    planilhas: {
      baseGeral: env.BASE_GERAL_PATH,
      deposito: env.PLANILHA_DEPOSITO,
    },
  };
});
