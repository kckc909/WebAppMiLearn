import { Controller, Get, Post, Put, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { SectionsService } from './sections.service.js';
import { CreateSectionDto, UpdateSectionDto } from './sections.dto.js';

@Controller('api/sections')
export class SectionsController {
  constructor(private readonly sectionsService: SectionsService) {}

  @Get()
  async getAllSections() {
    return this.sectionsService.findAll();
  }

  @Get('course/:courseId')
  async getSectionsByCourseId(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.sectionsService.findByCourseId(courseId);
  }

  @Get(':id')
  async getSectionById(@Param('id', ParseIntPipe) id: number) {
    return this.sectionsService.findById(id);
  }

  @Post()
  async createSection(@Body() createSectionDto: CreateSectionDto) {
    return this.sectionsService.create(createSectionDto);
  }

  @Put(':id')
  async updateSection(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSectionDto: UpdateSectionDto,
  ) {
    return this.sectionsService.update(id, updateSectionDto);
  }

  @Delete(':id')
  async deleteSection(@Param('id', ParseIntPipe) id: number) {
    return this.sectionsService.delete(id);
  }
}
