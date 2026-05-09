import { Module } from '@nestjs/common';
import { UserProfilesController } from './user-profiles.controller.js';
import { UserProfilesService } from './user-profiles.service.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [UserProfilesController],
  providers: [UserProfilesService, PrismaService],
  exports: [UserProfilesService],
})
export class UserProfilesModule {}
