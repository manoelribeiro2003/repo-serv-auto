import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { UnidadeType, DepositoType } from '@repo/contracts/schemas'

@Entity({ name: 'matrizes', schema: 'matrizaria_fab_3' })
export class MatrizEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, type: 'varchar' })
  codModelo: string;

  @Column({ length: 50, type: 'varchar' })
  codComponente: string;

  @Column({ length: 100, type: 'varchar' })
  descModelo: string;

  @Column({ length: 100, type: 'varchar' })
  descComponente: string;

  @Column({ length: 50, type: 'varchar' })
  codGrupoMaquina: string;

  @Column({ length: 100, type: 'varchar' })
  descGrupoMaquina: string;

  @Column({ type: 'integer' })
  codSeqProc: number;

  @Column({ length: 100, type: 'varchar' })
  descProcesso: string;

  @Column({ type: 'varchar', length: 10 })
  codNumeracao: string;

  @Column({ length: 50, type: 'varchar' })
  codFerramental: string;

  @Column({ length: 50, type: 'varchar' })
  codRefMatriz: string;

  @Column({ length: 50, type: 'varchar' })
  unidFerramental: string;

  @Column({ type: 'integer' })
  qtdMatrizesDisp: number;

  @Column({ type: 'integer' })
  qtdMatrizes: number;

  @Column({ length: 100, type: 'varchar' })
  descTipoEstrutura: string;

  @Column({ length: 50, type: 'varchar' })
  codSolaBase: string;

  @Column({ length: 50, type: 'varchar' })
  deposito: DepositoType;

  @Column({ length: 50, type: 'varchar' })
  prateleira: string;

  @Column({ length: 50, type: 'varchar' })
  box: string;

  @Column({ length: 50, type: 'varchar' })
  gaveta: string;

  @Column({ length: 50, type: 'varchar' })
  equipamento: string;

  @Column({ length: 50, type: 'varchar' })
  unidade: UnidadeType;

  @Column({ length: 50, type: 'varchar' })
  codNotaFiscal: string;

  @Column({ name: 'dt_emissao' })
  dtEmissao: Date;

  @Column({ name: 'dt_chegada' })
  dtChegada: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
