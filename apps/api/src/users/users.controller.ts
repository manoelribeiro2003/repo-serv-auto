import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { ZodSerializerDto } from 'nestjs-zod';

import {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
  UsersResponseDto,
} from './dto/user.dto.js';

import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Criar usuário
  @Post()
  @ZodSerializerDto(UserResponseDto)
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // Listar usuários
  @Get()
  @ZodSerializerDto(UsersResponseDto)
  findAll() {
    return this.usersService.findAll();
  }

  // Buscar usuário por ID
  @Get(':id')
  @ZodSerializerDto(UserResponseDto)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // Atualizar usuário
  @Patch(':id')
  @ZodSerializerDto(UserResponseDto)
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  // Excluir usuário
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
