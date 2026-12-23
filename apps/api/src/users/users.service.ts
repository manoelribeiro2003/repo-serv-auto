import { Injectable } from '@nestjs/common';
import type { CreateUserType, UpdateUserType } from '@repo/contracts/schemas';

@Injectable()
export class UsersService {
  create(data: CreateUserType) {}
  findOne(id: string) {}
  findAll() {}
  update(id: string, data: UpdateUserType) {}
  remove(id: string) {}
}
