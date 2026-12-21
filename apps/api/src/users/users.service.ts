import { Injectable } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto.js';

@Injectable()
export class UsersService {
  create(dto: CreateUserDto) {}
  findOne(id: string) {}
  findAll() {}
  update(id: string, dto: UpdateUserDto) {}
  remove(id: string) {}
}
