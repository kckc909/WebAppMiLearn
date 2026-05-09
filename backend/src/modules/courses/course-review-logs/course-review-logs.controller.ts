import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { CourseReviewLogsService } from './course-review-logs.service.js';
import { CreateCourseReviewLogDto } from './course-review-logs.dto.js';

@Controller('api/course-review-logs')
export class CourseReviewLogsController {
  constructor(private readonly courseReviewLogsService: CourseReviewLogsService) {}

  @Post()
  create(@Body() data: CreateCourseReviewLogDto) {
    return this.courseReviewLogsService.create(data);
  }

  @Get()
  findAll() {
    return this.courseReviewLogsService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.courseReviewLogsService.findById(id);
  }

  @Get('course/:courseId')
  findByCourseId(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.courseReviewLogsService.findByCourseId(courseId);
  }
}
