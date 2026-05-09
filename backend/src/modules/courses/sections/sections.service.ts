import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { sections } from '@prisma/client';
import { CreateSectionDto, UpdateSectionDto } from './sections.dto.js';

@Injectable()
export class SectionsService {
  constructor(private readonly prisma: PrismaService) { }

  async findAll(): Promise<sections[]> {
    return this.prisma.sections.findMany({
      include: {
        courses: {
          select: {
            id: true,
            title: true,
          }
        },
        lessons: {
          orderBy: {
            order_index: 'asc'
          }
        },
        _count: {
          select: {
            lessons: true
          }
        }
      },
      orderBy: {
        order_index: 'asc'
      }
    });
  }

  async findById(id: number): Promise<sections> {
    const section = await this.prisma.sections.findUnique({
      where: { id },
      include: {
        courses: true,
        lessons: {
          orderBy: {
            order_index: 'asc'
          }
        }
      }
    });

    if (!section) {
      throw new NotFoundException(`Không tìm thấy chương với ID ${id}`);
    }

    return section;
  }

  async findByCourseId(courseId: number): Promise<sections[]> {
    return this.prisma.sections.findMany({
      where: { course_id: courseId },
      include: {
        lessons: {
          orderBy: {
            order_index: 'asc'
          }
        },
        _count: {
          select: {
            lessons: true
          }
        }
      },
      orderBy: {
        order_index: 'asc'
      }
    });
  }

  async create(createSectionDto: CreateSectionDto): Promise<sections> {
    const course = await this.prisma.courses.findUnique({
      where: { id: createSectionDto.course_id }
    });

    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    return this.prisma.sections.create({
      data: createSectionDto,
      include: {
        courses: true,
        lessons: true
      }
    });
  }

  async update(id: number, updateSectionDto: UpdateSectionDto): Promise<sections> {
    const section = await this.prisma.sections.findUnique({ where: { id } });

    if (!section) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    return this.prisma.sections.update({
      where: { id },
      data: updateSectionDto,
      include: {
        courses: true,
        lessons: true
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const section = await this.prisma.sections.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            lessons: true
          }
        }
      }
    });

    if (!section) {
      throw new NotFoundException('Không tìm thấy chương để xóa');
    }

    if (section._count.lessons > 0) {
      throw new BadRequestException(`Không thể xóa chương có ${section._count.lessons} bài học. Vui lòng xóa bài học trước.`);
    }

    await this.prisma.sections.delete({
      where: { id }
    });

    return { message: 'Xóa chương thành công' };
  }
}
