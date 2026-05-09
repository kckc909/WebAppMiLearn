import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { QuizAttemptService } from './quiz_attempts.service.js';
import { CreateQuizAttemptDto, UpdateQuizAttemptDto } from './quiz_attempts.dto.js';

@Controller('api/exam-submissions')
export class QuizAttamptController {
  constructor(private readonly quiz_attemptssService: QuizAttemptService) { }

  @Post()
  create(@Body() data: CreateQuizAttemptDto) {
    return this.quiz_attemptssService.create(data);
  }

  @Get()
  findAll() {
    return this.quiz_attemptssService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.quiz_attemptssService.findById(id);
  }

  @Get('exam/:examId')
  findByExamId(@Param('examId', ParseIntPipe) examId: number) {
    return this.quiz_attemptssService.findByExamId(examId);
  }

  @Get('student/:studentId')
  findByStudentId(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.quiz_attemptssService.findByStudentId(studentId);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateQuizAttemptDto) {
    return this.quiz_attemptssService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.quiz_attemptssService.delete(id);
  }
}
