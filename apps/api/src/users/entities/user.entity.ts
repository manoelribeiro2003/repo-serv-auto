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
} from '@repo/contracts/schemas';

@Entity('usuarios')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100, name: 'nome' })
  name: string;

  @Column({ unique: true, name: 'email' })
  email: string;

  @Column({ unique: true, name: 'cracha' })
  badge: string;

  @Column({ select: false, name: 'senha' })
  password: string;

  @Column({
    type: 'enum',
    enum: UserUnit.options,
    name: 'unidade',
  })
  unit: string;

  @Column({
    type: 'enum',
    enum: UserFactory.options,
    name: 'fabrica',
  })
  factory: string;

  @Column({
    type: 'enum',
    enum: UserRoleSchema.options,
    default: 'user',
    name: 'permissao_acesso',
  })
  role: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
