import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { TRPCError } from '@trpc/server';
import { type Repository } from 'typeorm';
import { UserEntity } from '../users/entities/user.entity.js';
import { AuthApiService } from './auth-api.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly authApi: AuthApiService,
    private readonly jwt: JwtService,
    @InjectRepository(UserEntity)
    private readonly users: Repository<UserEntity>,
  ) {}

  async login(username: string, password: string) {
    if (!(await this.authApi.validate(username, password))) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Usuário ou senha inválidos, ou sem permissão de acesso',
      });
    }

    // o usuário digitado é o crachá cadastrado no seu banco
    const user = await this.users.findOneBy({ badge: username });
    if (!user) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'Usuário sem cadastro neste sistema',
      });
    }

    const token = await this.jwt.signAsync({
      sub: user.id,
      badge: user.badge,
      role: user.role,
    });

    return { token, user: { id: user.id, name: user.name, role: user.role } };
  }
}
