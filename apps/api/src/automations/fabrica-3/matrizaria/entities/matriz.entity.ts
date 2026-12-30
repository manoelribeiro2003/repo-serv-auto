import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'matrizes', schema: 'matrizaria_fab_3' })
export class MatrizEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'gp_ferramental', type: 'varchar', length: 50 })
  gpFerramental: string;

  @Column({ name: 'cod_ferramental', type: 'varchar', length: 50 })
  codFerramental: string;

  @Column({ name: 'desc_ferramental', type: 'varchar', length: 50 })
  descFerramental: string;

  @Column({ type: 'int' })
  quantidade: number;

  @Column({ type: 'boolean' })
  ativo: boolean;

  @Column({ name: 'ref_matriz', type: 'varchar', length: 50, nullable: true })
  refMatriz: string | null;

  @Column({ type: 'varchar', length: 50 })
  fabrica: string;

  @Column({ name: 'gp_maquina', type: 'varchar', length: 50, nullable: true })
  gpMaquina: string | null;

  @Column({ type: 'varchar', length: 50 })
  produto: string;

  @Column({ name: 'desc_produto', type: 'varchar', length: 100 })
  descProduto: string;

  @Column({ type: 'varchar', length: 10 })
  tamanho: string;

  @Column({ name: 'nota_fiscal', type: 'varchar', length: 50, nullable: true })
  notaFiscal: string | null;

  @Column({ name: 'dt_emissao', type: 'timestamp', nullable: true })
  dtEmissao: Date | null;

  @Column({ name: 'dt_chegada', type: 'timestamp', nullable: true })
  dtChegada: Date | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  deposito: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  prateleira: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  box: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  gaveta: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  injetora: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
