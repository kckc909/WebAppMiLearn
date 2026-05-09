import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service.js';
import {
  CreateEnrollmentDto,
  QueryEnrollmentDto,
  UpdateEnrollmentDto,
} from './enrollments.dto.js';

@Controller('api/enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Get()
  async getAllEnrollments(@Query() query: QueryEnrollmentDto) {
    return this.enrollmentsService.findAll(query);
  }

  @Get('check')
  async checkEnrollment(
    @Query('course_id', ParseIntPipe) courseId: number,
    @Query('user_id', ParseIntPipe) userId: number,
  ) {
    return this.enrollmentsService.checkEnrollment(courseId, userId);
  }

  @Post('lessons/:lessonId/complete')
  async markLessonComplete(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Body() body: { user_id: number; course_id: number },
  ) {
    return this.enrollmentsService.markLessonComplete(
      lessonId,
      body.user_id,
      body.course_id,
    );
  }

  @Get(':id')
  async getEnrollmentById(@Param('id', ParseIntPipe) id: number) {
    return this.enrollmentsService.findById(id);
  }

  @Post()
  async createEnrollment(@Body() payload: CreateEnrollmentDto) {
    return this.enrollmentsService.create(payload);
  }

  @Put(':id')
  async updateEnrollment(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateEnrollmentDto,
  ) {
    return this.enrollmentsService.update(id, payload);
  }

  @Patch(':id/complete')
  async completeEnrollment(@Param('id', ParseIntPipe) id: number) {
    return this.enrollmentsService.complete(id);
  }

  @Delete(':id')
  async deleteEnrollment(@Param('id', ParseIntPipe) id: number) {
    return this.enrollmentsService.delete(id);
  }
}
