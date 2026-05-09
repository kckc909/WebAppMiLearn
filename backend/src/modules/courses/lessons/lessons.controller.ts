import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, Query } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { PracticeService } from './practice.service.js';
import { ExamService } from './exam.service.js';
import { CreateLessonDto, UpdateLessonDto, SubmitPracticeDto, SubmitExamDto } from './lessons.dto.js';

@Controller('api/lessons')
export class LessonsController {
  constructor(
    private readonly lessonsService: LessonsService,
    private readonly practiceService: PracticeService,
    private readonly examService: ExamService,
  ) {}

  @Get()
  async getAllLessons() {
    return this.lessonsService.findAll();
  }

  @Get('section/:sectionId')
  async getLessonsBySectionId(@Param('sectionId', ParseIntPipe) sectionId: number) {
    return this.lessonsService.findBySectionId(sectionId);
  }

  @Get(':id')
  async getLessonById(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.findById(id);
  }

  @Post()
  async createLesson(@Body() createLessonDto: CreateLessonDto) {
    return this.lessonsService.create(createLessonDto);
  }

  @Put(':id')
  async updateLesson(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLessonDto: UpdateLessonDto,
  ) {
    return this.lessonsService.update(id, updateLessonDto);
  }

  @Delete(':id')
  async deleteLesson(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.delete(id);
  }

  // Practice endpoints
  @Post(':id/practice/submit')
  async submitPractice(
    @Param('id', ParseIntPipe) lessonId: number,
    @Body() body: { user_id: number; code: string; language: string },
  ) {
    const dto: SubmitPracticeDto = {
      lesson_id: lessonId,
      user_id: body.user_id,
      code: body.code,
      language: body.language,
    };
    return this.practiceService.submitPractice(dto);
  }

  @Get(':id/practice/submissions')
  async getPracticeSubmissions(
    @Param('id', ParseIntPipe) lessonId: number,
    @Query('user_id', ParseIntPipe) userId: number,
  ) {
    return this.practiceService.getUserSubmissions(userId, lessonId);
  }

  @Get(':id/practice/best')
  async getBestPracticeSubmission(
    @Param('id', ParseIntPipe) lessonId: number,
    @Query('user_id', ParseIntPipe) userId: number,
  ) {
    return this.practiceService.getBestSubmission(userId, lessonId);
  }

  // Exam endpoints
  @Post(':id/exam/submit')
  async submitExam(
    @Param('id', ParseIntPipe) lessonId: number,
    @Body() body: { user_id: number; answers: Record<number, any>; time_spent?: number },
  ) {
    const dto: SubmitExamDto = {
      lesson_id: lessonId,
      user_id: body.user_id,
      answers: body.answers,
      time_spent: body.time_spent,
    };
    return this.examService.submitExam(dto);
  }

  @Get(':id/exam/attempts')
  async getExamAttempts(
    @Param('id', ParseIntPipe) lessonId: number,
    @Query('user_id', ParseIntPipe) userId: number,
  ) {
    return this.examService.getUserAttempts(userId, lessonId);
  }

  @Get(':id/exam/best')
  async getBestExamAttempt(
    @Param('id', ParseIntPipe) lessonId: number,
    @Query('user_id', ParseIntPipe) userId: number,
  ) {
    return this.examService.getBestAttempt(userId, lessonId);
  }
}
