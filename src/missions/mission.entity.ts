import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

export type MissionCategory = 'BEACH_CLEANUP' | 'TREE_PLANTING' | 'ZERO_WASTE_WORKSHOP';

@Entity('missions')
export class Mission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column()
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Index()
  @Column({ type: 'varchar' })
  category!: MissionCategory;

  @Index()
  @Column()
  location!: string;

  @Index()
  @Column({ type: 'timestamptz' })
  date!: Date;

  @Column({ type: 'int', default: 20 })
  capacity!: number;

  @Column({ type: 'int', default: 0 })
  participantsCount!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
