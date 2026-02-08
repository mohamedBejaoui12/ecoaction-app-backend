import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Participation } from './participation.entity';
import { ParticipationsService } from './participations.service';
import { ParticipationsController } from './participations.controller';
import { MissionsModule } from '../missions/missions.module';
import { UsersModule } from '../users/users.module';
import { Mission } from 'src/missions/mission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Participation,Mission]), MissionsModule, UsersModule],
  providers: [ParticipationsService],
  controllers: [ParticipationsController],
  exports: [ParticipationsService]
})
export class ParticipationsModule {}
