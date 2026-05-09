import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ProgressService } from './progress.service.js';
import { CreateProgressDto, UpdateProgressDto } from './progress.dto.js';

@Controller('api/progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get()
  async getAllProgress() {
    return this.progressService.findAll();
  }

  @Get('enrollment/:enrollmentId')
  async getProgressByEnrollmentId(@Param('enrollmentId', ParseIntPipe) enrollmentId: number) {
    return this.progressService.findByEnrollmentId(enrollmentId);
  }

  @Get(':id')
  async getProgressById(@Param('id', ParseIntPipe) id: number) {
    return this.progressService.findById(id);
  }

  @Post()
  async createProgress(@Body() createProgressDto: CreateProgressDto) {
    return this.progressService.create(createProgressDto);
  }

  @Put(':id')
  async updateProgress(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProgressDto: UpdateProgressDto,
  ) {
    return this.progressService.update(id, updateProgressDto);
  }

  @Delete(':id')
  async deleteProgress(@Param('id', ParseIntPipe) id: number) {
    return this.progressService.delete(id);
  }
}
