import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateCourseReviewLogDto } from './course-review-logs.dto.js';

@Injectable()
export class CourseReviewLogsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCourseReviewLogDto) {
    return this.prisma.course_review_logs.create({ data });
  }

  async findAll() {
    return this.prisma.course_review_logs.findMany({ include: { courses: true } });
  }

  async findById(id: number) {
    return this.prisma.course_review_logs.findUnique({
      where: { id },
      include: { courses: true },
    });
  }

  async findByCourseId(courseId: number) {
    return this.prisma.course_review_logs.findMany({
      where: { course_id: courseId },
      include: { courses: true },
    });
  }
}
