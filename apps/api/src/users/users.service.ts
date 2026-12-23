import { Injectable } from '@nestjs/common';
import type { CreateUserType, UpdateUserType } from './users.schema.js';

@Injectable()
export class UsersService {
  create(data: CreateUserType) {}
  findOne(id: string) {}
  findAll() {}
  update(id: string, data: UpdateUserType) {}
  remove(id: string) {}
}
