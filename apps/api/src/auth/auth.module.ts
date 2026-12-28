import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../users/entities/user.entity.js';
import { AppContext } from './app.context.js';
import { AuthApiService } from './auth-api.service.js';
import { AuthRouter } from './auth.router.js';
import { AuthService } from './auth.service.js';
import { AdminMiddleware, AuthMiddleware } from './auth.middleware.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '8h' },
      }),
    }),
  ],
  providers: [
    AuthApiService,
    AuthService,
    AuthRouter,
    AppContext,
    AuthMiddleware,
    AdminMiddleware,
  ],
  exports: [AuthMiddleware, AdminMiddleware],
})
export class AuthModule {}
