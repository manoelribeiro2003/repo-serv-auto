import { Input, Mutation, Router } from 'nestjs-trpc';
import { z } from 'zod';
import { AuthService } from './auth.service.js';

const LoginSchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

const LoginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.number(),
    name: z.string(),
    role: z.enum(['admin', 'user', 'moderator']),
  }),
});

@Router({ alias: 'auth' })
export class AuthRouter {
  constructor(private readonly authService: AuthService) {}

  @Mutation({ input: LoginSchema, output: LoginResponseSchema })
  login(@Input('username') username: string, @Input('password') password: string) {
    return this.authService.login(username, password);
  }
}
