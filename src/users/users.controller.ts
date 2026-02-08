import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import express from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from './users.service';
import { RequestUser } from '../auth/request-user.type';

@Controller('me')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async profile(@Req() req: express.Request) {
    const u = req.user as RequestUser;
    const user = await this.users.findById(u.sub);
    return {
      id: user?.id,
      email: user?.email,
      fullName: user?.fullName,
      actionsDone: user?.actionsDone ?? 0,
    };
  }
}
