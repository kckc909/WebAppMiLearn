import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { QuestionsService } from './questions.service.js';
import { CreateQuestionDto, UpdateQuestionDto } from './questions.dto.js';

@Controller('api/questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Post()
  create(@Body() data: CreateQuestionDto) {
    return this.questionsService.create(data);
  }

  @Get()
  findAll() {
    return this.questionsService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.questionsService.findById(id);
  }

  @Get('exam/:examId')
  findByExamId(@Param('examId', ParseIntPipe) examId: number) {
    return this.questionsService.findByExamId(examId);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateQuestionDto) {
    return this.questionsService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.questionsService.delete(id);
  }
}
