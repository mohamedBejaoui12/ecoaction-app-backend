import { Body, Controller, Get, NotFoundException, Param, Post, Query } from '@nestjs/common';
import { MissionsService } from './missions.service';
import { QueryMissionsDto } from './dto/query-missions.dto';
import { CreateMissionDto } from './dto/create-mission.dto';

@Controller('missions')
export class MissionsController {
  constructor(private readonly missions: MissionsService) {}

  @Get()
  list(@Query() query: QueryMissionsDto) {
    return this.missions.list(query);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const mission = await this.missions.get(id);
    if (!mission) throw new NotFoundException('Mission not found');
    return mission;
  }

  // Pour le mini-projet: endpoint simple pour créer des missions (pas d’admin role)
  @Post()
  create(@Body() dto: CreateMissionDto) {
    return this.missions.create(dto);
  }
}
