import { Module } from '@nestjs/common';
import { PrismaModule } from '../../../prisma.module.js';
import { LessonDiscussionsController } from './lesson-discussions.controller.js';
import { LessonDiscussionsService } from './lesson-discussions.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [LessonDiscussionsController],
  providers: [LessonDiscussionsService],
  exports: [LessonDiscussionsService],
})
export class LessonDiscussionsModule {}
