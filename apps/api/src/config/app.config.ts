import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EnvSchema } from './env.schema.js';

export default registerAs('app', () => {
  const result = EnvSchema.safeParse(process.env);

  if (!result.success) {
    console.error('\nErro nas variáveis de ambiente:\n');
    for (const issue of result.error.issues) {
      console.error(`- ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
  }

  const env = result.data;

  return {
    environment: process.env.NODE_ENV,
    database: {
      type: 'postgres',
      host: env.DATABASE_HOST,
      port: env.DATABASE_PORT,
      username: env.DATABASE_USER,
      password: env.DATABASE_PASSWORD,
      database: env.DATABASE_NAME,
      autoLoadEntities: true,
      synchronize: env.NODE_ENV === 'development',
    } satisfies TypeOrmModuleOptions,
  };
});
