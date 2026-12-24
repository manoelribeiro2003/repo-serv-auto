import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2'
import { type Repository } from 'typeorm';
import type {
  CreateUserType,
  UpdateUserType,
  UserResponseType,
} from '@repo/contracts/schemas';
import { UserEntity } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  private toResponse(user: UserEntity): UserResponseType {
    return {
      id: user.id,
      name: user.name,
      badge: user.badge,
      unit: user.unit,
      factory: user.factory,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private async findEntity(id: number): Promise<UserEntity> {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return user;
  }

  private async ensureBadgeAvailable(badge: string): Promise<void> {
    if (await this.userRepository.existsBy({ badge })) {
      throw new ConflictException(`Usuário com crachá ${badge} já cadastrado`);
    }
  }

  async create(data: CreateUserType): Promise<UserResponseType> {
    await this.ensureBadgeAvailable(data.badge);

    const user = this.userRepository.create({
      ...data,
      password: await argon2.hash(data.password),
    });

    return this.toResponse(await this.userRepository.save(user));
  }

  async findOne(id: number): Promise<UserResponseType> {
    return this.toResponse(await this.findEntity(id));
  }

  async findAll(): Promise<UserResponseType[]> {
    const users = await this.userRepository.find();
    return users.map((user) => this.toResponse(user));
  }

  async update(id: number, data: UpdateUserType): Promise<UserResponseType> {
    const user = await this.findEntity(id);

    if (data.badge && data.badge !== user.badge) {
      await this.ensureBadgeAvailable(data.badge);
    }

    Object.assign(user, data);

    if (data.password) {
      user.password = await argon2.hash(data.password);
    }

    return this.toResponse(await this.userRepository.save(user));
  }

  async remove(id: number): Promise<boolean> {
    await this.userRepository.remove(await this.findEntity(id));
    return true;
  }
}
