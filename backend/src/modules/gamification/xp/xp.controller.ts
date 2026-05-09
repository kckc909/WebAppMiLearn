import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { XpService } from './xp.service.js';
import { AwardXpDto } from './xp.dto.js';

@Controller('api/xp')
export class XpController {
  constructor(private readonly xpService: XpService) {}

  @Get('user/:userId')
  async getUserXp(@Param('userId', ParseIntPipe) userId: number) {
    return this.xpService.getUserXp(userId);
  }

  @Get('user/:userId/stats')
  async getUserXpStats(@Param('userId', ParseIntPipe) userId: number) {
    return this.xpService.getUserXpStats(userId);
  }

  @Get('user/:userId/rank')
  async getUserRank(@Param('userId', ParseIntPipe) userId: number) {
    return this.xpService.getUserRank(userId);
  }

  @Post('user/:userId/award')
  async awardXp(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() awardXpDto: AwardXpDto,
  ) {
    return this.xpService.awardXp(userId, awardXpDto);
  }

  @Post('user/:userId/streak')
  async updateStreak(@Param('userId', ParseIntPipe) userId: number) {
    return this.xpService.updateStreak(userId);
  }

  @Post('user/:userId/reset-streak')
  async resetStreak(@Param('userId', ParseIntPipe) userId: number) {
    return this.xpService.resetStreak(userId);
  }

  @Get('leaderboard')
  async getLeaderboard(
    @Query('page', ParseIntPipe) page = 1,
    @Query('limit', ParseIntPipe) limit = 10,
  ) {
    return this.xpService.getXpLeaderboard(page, limit);
  }
}
