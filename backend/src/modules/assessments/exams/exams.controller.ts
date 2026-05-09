import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ExamsService } from './exams.service.js';
import { CreateExamDto, UpdateExamDto, CreateQuestionDto, UpdateQuestionDto, CreateExamSubmissionDto } from './exams.dto.js';

@Controller('api/exams')
export class ExamsController {
  constructor(private readonly examsService: ExamsService) {}

  @Post()
  createExam(@Body() data: CreateExamDto) {
    return this.examsService.createExam(data);
  }

  @Get()
  findAllExams() {
    return this.examsService.findAllExams();
  }

  @Get(':id')
  findExamById(@Param('id', ParseIntPipe) id: number) {
    return this.examsService.findExamById(id);
  }

  @Put(':id')
  updateExam(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateExamDto) {
    return this.examsService.updateExam(id, data);
  }

  @Delete(':id')
  deleteExam(@Param('id', ParseIntPipe) id: number) {
    return this.examsService.deleteExam(id);
  }

  @Post('questions')
  createQuestion(@Body() data: CreateQuestionDto) {
    return this.examsService.createQuestion(data);
  }

  @Get('questions')
  findAllQuestions() {
    return this.examsService.findAllQuestions();
  }

  @Get('questions/:id')
  findQuestionById(@Param('id', ParseIntPipe) id: number) {
    return this.examsService.findQuestionById(id);
  }

  @Put('questions/:id')
  updateQuestion(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateQuestionDto) {
    return this.examsService.updateQuestion(id, data);
  }

  @Delete('questions/:id')
  deleteQuestion(@Param('id', ParseIntPipe) id: number) {
    return this.examsService.deleteQuestion(id);
  }

  @Post('submissions')
  createSubmission(@Body() data: CreateExamSubmissionDto) {
    return this.examsService.createSubmission(data);
  }

  @Get('submissions')
  findAllSubmissions() {
    return this.examsService.findAllSubmissions();
  }

  @Get('submissions/:id')
  findSubmissionById(@Param('id', ParseIntPipe) id: number) {
    return this.examsService.findSubmissionById(id);
  }
}
