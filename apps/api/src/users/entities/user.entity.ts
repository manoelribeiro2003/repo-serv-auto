import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import {
  UserRole as UserRoleSchema,
  UserUnit,
  UserFactory,
} from '@repo/contracts';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  senha: string;

  @Column({ nullable: true })
  chacha?: string;

  @Column({
    type: 'enum',
    enum: UserRoleSchema.options,
    default: 'user',
  })
  role: string;

  @Column({
    type: 'enum',
    enum: UserUnit.options,
    nullable: true,
  })
  unidade?: string;

  @Column({
    type: 'enum',
    enum: UserFactory.options,
  })
  fabrica: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
