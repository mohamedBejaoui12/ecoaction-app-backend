import { Controller, Delete, Get, Param, ParseUUIDPipe, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ParticipationsService } from './participations.service';
import express, { Request } from 'express';
import { RequestUser } from '../auth/request-user.type';

@Controller()
export class ParticipationsController {
  constructor(private readonly participations: ParticipationsService) {}

  @UseGuards(JwtAuthGuard)
@Post('missions/:id/join')
join(@Req() req: express.Request, @Param('id', new ParseUUIDPipe()) missionId: string) {
  const user = req.user as RequestUser;
  return this.participations.join(user.sub, missionId);
}
  @UseGuards(JwtAuthGuard)
  @Delete('missions/:id/join')
 cancel(@Req() req: express.Request, @Param('id', new ParseUUIDPipe()) missionId: string) {
  const user = req.user as RequestUser;
  return this.participations.cancel(user.sub, missionId);
}

  @UseGuards(JwtAuthGuard)
  @Get('me/missions')
  myMissions(@Req() req: express.Request) {
    const user = req.user as RequestUser;
    return this.participations.myMissions(user.sub);
  }
}
