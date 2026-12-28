import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TRPCError } from '@trpc/server';
import type { MiddlewareOptions, TRPCMiddleware } from 'nestjs-trpc';

type Context = { req: { headers: { authorization?: string } } };
type Payload = { sub: number; badge: string; role: string };

@Injectable()
export class AuthMiddleware implements TRPCMiddleware {
  constructor(private readonly jwt: JwtService) {}

  async use({ ctx, next }: MiddlewareOptions) {
    const { req } = ctx as Context;
    const [type, token] = req.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) {
      throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Faça login' });
    }

    let user: Payload;
    try {
      user = await this.jwt.verifyAsync<Payload>(token);
    } catch {
      throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Sessão expirada' });
    }

    return next({ ctx: { user } });
  }
}

@Injectable()
export class AdminMiddleware implements TRPCMiddleware {
  async use({ ctx, next }: MiddlewareOptions) {
    if ((ctx as { user?: Payload }).user?.role !== 'admin') {
      throw new TRPCError({ code: 'FORBIDDEN', message: 'Acesso restrito' });
    }
    return next();
  }
}
