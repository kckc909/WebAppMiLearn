import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { CoursesService } from './courses.service.js';
import { CreateCourseDto, UpdateCourseDto, CreateCourseReviewLogDto } from './courses.dto.js';
import { SyncCourseStructureDto } from './courses-structure.dto.js';

@Controller('api/courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  create(@Body() data: CreateCourseDto) {
    return this.coursesService.create(data);
  }

  @Get()
  findAll() {
    return this.coursesService.getAll();
  }

  @Get('catalog')
  getCatalog() {
    return this.coursesService.getCatalog();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.getById(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateCourseDto) {
    return this.coursesService.update(id, data);
  }

  @Post(':id/sync-structure')
  syncStructure(@Param('id', ParseIntPipe) id: number, @Body() data: SyncCourseStructureDto) {
    return this.coursesService.syncStructure(id, data);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.delete(id);
  }

  @Get('pending')
  findPendingCourses() {
    return this.coursesService.getPendingCourses();
  }

  @Post(':id/submit')
  submitForReview(@Param('id', ParseIntPipe) id: number, @Body() body: { instructor_id: number }) {
    return this.coursesService.submitForReview(id, body.instructor_id);
  }

  @Post(':id/withdraw')
  withdrawSubmission(@Param('id', ParseIntPipe) id: number, @Body() body: { instructor_id: number }) {
    return this.coursesService.withdrawSubmission(id, body.instructor_id);
  }

  @Post(':id/approve')
  approveCourse(@Param('id', ParseIntPipe) id: number, @Body() body: { admin_id: number }) {
    return this.coursesService.approveCourse(id, body.admin_id);
  }

  @Post(':id/reject')
  rejectCourse(@Param('id', ParseIntPipe) id: number, @Body() body: { admin_id: number; reason: string }) {
    return this.coursesService.rejectCourse(id, body.admin_id, body.reason);
  }
}
