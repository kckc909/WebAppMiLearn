import { Module } from '@nestjs/common';
import { CourseReviewLogsController } from './course-review-logs.controller.js';
import { CourseReviewLogsService } from './course-review-logs.service.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [CourseReviewLogsController],
  providers: [CourseReviewLogsService, PrismaService],
  exports: [CourseReviewLogsService],
})
export class CourseReviewLogsModule {}
