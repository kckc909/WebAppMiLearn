import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { course_reviews } from '@prisma/client';
import { CreateReviewDto, UpdateReviewDto } from './reviews.dto.js';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<course_reviews[]> {
    return this.prisma.course_reviews.findMany({
      include: {
        courses: {
          select: {
            id: true,
            title: true,
          }
        },
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });
  }

  async findById(id: number): Promise<course_reviews> {
    const review = await this.prisma.course_reviews.findUnique({
      where: { id },
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          }
        }
      }
    });

    if (!review) {
      throw new NotFoundException(`Không tìm thấy đánh giá với ID ${id}`);
    }

    return review;
  }

  async findByCourseId(courseId: number): Promise<course_reviews[]> {
    return this.prisma.course_reviews.findMany({
      where: { course_id: courseId, is_public: true },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });
  }

  async findByStudentId(studentId: number): Promise<course_reviews[]> {
    return this.prisma.course_reviews.findMany({
      where: { user_id: studentId },
      include: {
        courses: {
          select: {
            id: true,
            title: true,
            thumbnail_url: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });
  }

  async create(createReviewDto: CreateReviewDto): Promise<course_reviews> {
    const existingReview = await this.prisma.course_reviews.findFirst({
      where: {
        course_id: createReviewDto.course_id,
        user_id: createReviewDto.user_id
      }
    });

    if (existingReview) {
      throw new BadRequestException('Bạn đã đánh giá khóa học này rồi');
    }

    const enrollment = await this.prisma.course_enrollments.findFirst({
      where: {
        course_id: createReviewDto.course_id,
        student_id: createReviewDto.user_id
      }
    });

    if (!enrollment) {
      throw new BadRequestException('Bạn phải đăng ký khóa học trước khi đánh giá');
    }

    return this.prisma.course_reviews.create({
      data: {
        course_id: createReviewDto.course_id,
        user_id: createReviewDto.user_id,
        rating: createReviewDto.rating,
        comment: createReviewDto.comment,
        is_public: createReviewDto.is_public ?? true,
      },
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          }
        }
      }
    });
  }

  async update(id: number, updateReviewDto: UpdateReviewDto): Promise<course_reviews> {
    const review = await this.prisma.course_reviews.findUnique({ where: { id } });
    
    if (!review) {
      throw new NotFoundException('Không tìm thấy đánh giá');
    }

    return this.prisma.course_reviews.update({
      where: { id },
      data: updateReviewDto,
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          }
        }
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const review = await this.prisma.course_reviews.findUnique({ where: { id } });
    
    if (!review) {
      throw new NotFoundException('Không tìm thấy đánh giá để xóa');
    }

    await this.prisma.course_reviews.delete({
      where: { id }
    });

    return { message: 'Xóa đánh giá thành công' };
  }
}
