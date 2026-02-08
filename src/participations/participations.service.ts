import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Participation } from './participation.entity';
import { Mission } from '../missions/mission.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class ParticipationsService {
  constructor(
    @InjectRepository(Participation) private readonly partRepo: Repository<Participation>,
    @InjectRepository(Mission) private readonly missionRepo: Repository<Mission>,
    private readonly dataSource: DataSource,
    private readonly users: UsersService,
  ) {}

  async join(userId: string, missionId: string) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    return this.dataSource.transaction(async (manager) => {
      const mission = await manager.findOne(Mission, { where: { id: missionId } });
      if (!mission) throw new NotFoundException('Mission not found');

      const existing = await manager.findOne(Participation, {
        where: { user: { id: userId } as any, mission: { id: missionId } as any },
      });
      if (existing) return existing;

      if (mission.participantsCount >= mission.capacity) {
        throw new BadRequestException('Mission is full');
      }

      mission.participantsCount += 1;
      await manager.save(mission);

      const participation = manager.create(Participation, { user, mission });
      return manager.save(participation);
    });
  }

  async cancel(userId: string, missionId: string) {
    return this.dataSource.transaction(async (manager) => {
      const participation = await manager.findOne(Participation, {
        where: { user: { id: userId } as any, mission: { id: missionId } as any },
      });
      if (!participation) throw new NotFoundException('Participation not found');

      const mission = participation.mission;
      mission.participantsCount = Math.max(0, mission.participantsCount - 1);
      await manager.save(mission);

      await manager.remove(participation);
      return { ok: true };
    });
  }

  async myMissions(userId: string) {
    const participations = await this.partRepo.find({
      where: { user: { id: userId } as any },
      order: { createdAt: 'DESC' },
    });
    return participations.map((p) => p.mission);
  }
}
