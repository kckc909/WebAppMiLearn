import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ReviewsService } from './reviews.service.js';
import { CreateReviewDto, UpdateReviewDto } from './reviews.dto.js';

@Controller('api/reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  async getAllReviews() {
    return this.reviewsService.findAll();
  }

  @Get('course/:courseId')
  async getReviewsByCourseId(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.reviewsService.findByCourseId(courseId);
  }

  @Get('student/:studentId')
  async getReviewsByStudentId(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.reviewsService.findByStudentId(studentId);
  }

  @Get(':id')
  async getReviewById(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.findById(id);
  }

  @Post()
  async createReview(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.create(createReviewDto);
  }

  @Put(':id')
  async updateReview(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReviewDto: UpdateReviewDto,
  ) {
    return this.reviewsService.update(id, updateReviewDto);
  }

  @Delete(':id')
  async deleteReview(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.delete(id);
  }
}
