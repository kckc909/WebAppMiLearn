import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller.js';
import { CoursesService } from './courses.service.js';
import { PrismaService } from '../../../prisma.service.js';
import { UploadModule } from '../../upload/upload.module.js';

@Module({
  imports: [UploadModule],
  controllers: [CoursesController],
  providers: [CoursesService, PrismaService],
  exports: [CoursesService],
})
export class CoursesModule {}
