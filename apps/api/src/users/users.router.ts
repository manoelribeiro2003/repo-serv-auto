import { Router, Query, Mutation, Input } from 'nestjs-trpc';
import { z } from 'zod';
import {
  CreateUserSchema,
  type CreateUserType,
  UpdateUserSchema,
  type UpdateUserType,
  UserResponseSchema,
} from '@repo/contracts/schemas';
import { UsersService } from './users.service.js';

@Router({ alias: 'users' })
export class UsersRouter {
  constructor(private readonly usersService: UsersService) {}

  @Query({
    input: z.object({
      id: z.uuid(),
    }),
    output: UserResponseSchema,
  })
  getById(@Input('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Query({
    output: z.array(UserResponseSchema),
  })
  getAll() {
    return this.usersService.findAll();
  }

  @Mutation({
    input: CreateUserSchema,
    output: UserResponseSchema,
  })
  create(@Input() userData: CreateUserType) {
    return this.usersService.create(userData);
  }

  @Mutation({
    input: z.object({
      id: z.uuid(),
      data: UpdateUserSchema,
    }),
    output: UserResponseSchema,
  })
  update(@Input('id') id: string, @Input('data') data: UpdateUserType) {
    return this.usersService.update(id, data);
  }

  @Mutation({
    input: z.object({
      id: z.uuid(),
    }),
    output: z.boolean(),
  })
  delete(@Input('id') id: string) {
    return this.usersService.remove(id);
  }
}
