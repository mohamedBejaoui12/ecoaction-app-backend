import { Injectable, OnModuleInit } from '@nestjs/common';
import { MissionsService } from './missions.service';

@Injectable()
export class MissionsSeed implements OnModuleInit {
  constructor(private readonly missions: MissionsService) {}
  onModuleInit() {
    return this.missions.seedIfEmpty();
  }
}
