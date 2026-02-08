import { Entity, PrimaryGeneratedColumn, ManyToOne, Unique, CreateDateColumn, Index } from 'typeorm';
import { User } from '../users/user.entity';
import { Mission } from '../missions/mission.entity';

@Entity('participations')
@Unique(['user', 'mission'])
export class Participation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  user!: User;

  @Index()
  @ManyToOne(() => Mission, { eager: true, onDelete: 'CASCADE' })
  mission!: Mission;

  @CreateDateColumn()
  createdAt!: Date;
}
