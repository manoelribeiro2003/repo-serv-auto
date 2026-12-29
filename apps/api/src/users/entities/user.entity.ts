import {
  type UserFactoryType,
  UserRoleSchema,
  type UserRoleType,
  type UserUnitType,
} from '@repo/contracts/schemas';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { nowDateTime } from '../../utils/now-date-time.js';

@Entity({ name: 'usuarios', schema: 'matrizaria_fab_3' })
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, name: 'nome', type: 'varchar' })
  name: string;

  @Column({ unique: true, name: 'cracha', type: 'varchar' })
  badge: string;

  @Column({ select: false, name: 'senha', type: 'varchar' })
  password: string;

  @Column({ name: 'unidade', type: 'varchar' })
  unit: UserUnitType;

  @Column({ name: 'fabrica', type: 'varchar' })
  factory: UserFactoryType;

  @Column({
    default: UserRoleSchema.enum.user,
    name: 'permissao_acesso',
    type: 'varchar',
  })
  role: UserRoleType;

  @Column({ name: 'created_at', type: 'varchar', length: 19, update: false })
  createdAt: string;

  @Column({ name: 'updated_at', type: 'varchar', length: 19 })
  updatedAt: string;

  @BeforeInsert()
  setCreatedAt() {
    this.createdAt = this.updatedAt = nowDateTime();
  }

  @BeforeUpdate()
  setUpdatedAt() {
    this.updatedAt = nowDateTime();
  }
}
