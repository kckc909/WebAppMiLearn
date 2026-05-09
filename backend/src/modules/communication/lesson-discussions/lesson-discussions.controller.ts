import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { LessonDiscussionsService } from './lesson-discussions.service.js';
import {
  CreateLessonDiscussionDto,
  QueryLessonDiscussionDto,
  UpdateLessonDiscussionDto,
} from './lesson-discussions.dto.js';

@Controller('api/lesson-discussions')
export class LessonDiscussionsController {
  constructor(
    private readonly lessonDiscussionsService: LessonDiscussionsService,
  ) {}

  @Get()
  async getAllDiscussions(@Query() query: QueryLessonDiscussionDto) {
    return this.lessonDiscussionsService.findAll(query);
  }

  @Get('lesson/:lessonId')
  async getDiscussionsByLesson(@Param('lessonId', ParseIntPipe) lessonId: number) {
    return this.lessonDiscussionsService.getByLesson(lessonId);
  }

  @Get(':id')
  async getDiscussionById(@Param('id', ParseIntPipe) id: number) {
    return this.lessonDiscussionsService.findById(id);
  }

  @Get(':id/replies')
  async getReplies(@Param('id', ParseIntPipe) id: number) {
    return this.lessonDiscussionsService.getReplies(id);
  }

  @Post()
  async createDiscussion(@Body() payload: CreateLessonDiscussionDto) {
    return this.lessonDiscussionsService.create(payload);
  }

  @Put(':id')
  async updateDiscussion(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateLessonDiscussionDto,
  ) {
    return this.lessonDiscussionsService.update(id, payload);
  }

  @Delete(':id')
  async deleteDiscussion(@Param('id', ParseIntPipe) id: number) {
    return this.lessonDiscussionsService.delete(id);
  }
}
