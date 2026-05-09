import { Module } from '@nestjs/common';
import { InstructorsService } from './instructors.service.js';
import { InstructorsController } from './instructors.controller.js';
import { CoursesModule } from '../courses/courses.module.js';

@Module({
  imports: [CoursesModule],
  controllers: [InstructorsController],
  providers: [InstructorsService],
  exports: [InstructorsService],
})
export class InstructorsModule {}
