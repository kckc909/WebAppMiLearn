import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateProgressDto, UpdateProgressDto } from './progress.dto.js';

@Injectable()
export class ProgressService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.lesson_progress.findMany({
      include: {
        course_enrollments: {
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
              }
            }
          }
        },
        lessons: {
          select: {
            id: true,
            title: true,
          }
        }
      }
    });
  }

  async findById(id: number) {
    const progress = await this.prisma.lesson_progress.findUnique({
      where: { id },
    });

    return progress;
  }

  async findByEnrollmentId(enrollmentId: number) {
    return this.prisma.lesson_progress.findMany({
      where: { enrollment_id: enrollmentId },
      include: {
        lessons: {
          select: {
            id: true,
            title: true,
          }
        }
      },
      orderBy: {
        last_updated_at: 'desc'
      }
    });
  }

  async findByUserId(userId: number) {
    return this.prisma.lesson_progress.findMany({
      where: { 
        course_enrollments: { 
          student_id: userId 
        } 
      },
      include: {
        lessons: {
          include: {
            sections: {
              select: {
                id: true,
                title: true,
              }
            }
          }
        }
      },
      orderBy: {
        last_updated_at: 'desc'
      }
    });
  }

  async create(data: CreateProgressDto) {
    return this.prisma.lesson_progress.create({
      data,
      include: {
        course_enrollments: true,
        lessons: true
      }
    });
  }

  async update(id: number, data: UpdateProgressDto) {
    const progress = await this.prisma.lesson_progress.findUnique({ where: { id } });
    
    if (!progress) {
      throw new NotFoundException('Không tìm thấy tiến độ');
    }

    return this.prisma.lesson_progress.update({
      where: { id },
      data,
      include: {
        course_enrollments: true,
        lessons: true
      }
    });
  }

  async delete(id: number) {
    const progress = await this.prisma.lesson_progress.findUnique({ where: { id } });
    
    if (!progress) {
      throw new NotFoundException('Không tìm thấy tiến độ để xóa');
    }

    await this.prisma.lesson_progress.delete({
      where: { id }
    });

    return { message: 'Xóa tiến độ thành công' };
  }
}
