import { Module } from '@nestjs/common';
import { MissionsService } from './missions.service';
import { MissionsController } from './missions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mission } from './mission.entity';
import { MissionsSeed } from './missions.seed';

@Module({
  imports:[
    TypeOrmModule.forFeature([Mission])
  ],
  providers: [MissionsService, MissionsSeed],
  controllers: [MissionsController],
  exports: [MissionsService]
})
export class MissionsModule {}
