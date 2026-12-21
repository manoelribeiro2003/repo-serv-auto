import { createZodDto } from 'nestjs-zod';
import {
  CreateUserSchema,
  UpdateUserSchema,
  UserResponseSchema,
} from '@repo/contracts';
import { z } from 'zod';

export class CreateUserDto extends createZodDto(CreateUserSchema) {}

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {}

export class UserResponseDto extends createZodDto(UserResponseSchema) {}

export class UsersResponseDto extends createZodDto(
  z.array(UserResponseSchema),
) {}
