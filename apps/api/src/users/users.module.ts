import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersRouter } from './users.router.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  providers: [UsersService, UsersRouter],
  exports: [UsersService],
})
export class UsersModule {}
