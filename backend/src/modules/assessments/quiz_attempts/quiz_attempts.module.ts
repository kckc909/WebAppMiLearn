import { Module } from '@nestjs/common';
import { QuizAttamptController } from './quiz_attempts.controller.js';
import { QuizAttemptService } from './quiz_attempts.service.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [QuizAttamptController],
  providers: [QuizAttemptService, PrismaService],
  exports: [QuizAttemptService],
})
export class ExamSubmissionsModule {}
