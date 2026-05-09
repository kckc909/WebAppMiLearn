import { Module } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { PracticeService } from './practice.service.js';
import { ExamService } from './exam.service.js';
import { LessonsController } from './lessons.controller.js';
import { PrismaService } from '../../../prisma.service.js';
import { UploadModule } from '../../upload/upload.module.js';

@Module({
  imports: [UploadModule],
  controllers: [LessonsController],
  providers: [LessonsService, PracticeService, ExamService, PrismaService],
  exports: [LessonsService, PracticeService, ExamService],
})
export class LessonsModule {}
