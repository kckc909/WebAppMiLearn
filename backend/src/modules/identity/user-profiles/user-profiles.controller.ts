import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { UserProfilesService } from './user-profiles.service.js';
import { CreateUserProfileDto, UpdateUserProfileDto } from './user-profiles.dto.js';

@Controller('api/user-profiles')
export class UserProfilesController {
  constructor(private readonly userProfilesService: UserProfilesService) {}

  @Get('user/:userId')
  findByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.userProfilesService.findByUserId(userId);
  }

  @Post('user/:userId')
  create(@Param('userId', ParseIntPipe) userId: number, @Body() data: CreateUserProfileDto) {
    return this.userProfilesService.create(userId, data);
  }

  @Put('user/:userId')
  update(@Param('userId', ParseIntPipe) userId: number, @Body() data: UpdateUserProfileDto) {
    return this.userProfilesService.update(userId, data);
  }

  @Delete('user/:userId')
  delete(@Param('userId', ParseIntPipe) userId: number) {
    return this.userProfilesService.delete(userId);
  }
}
