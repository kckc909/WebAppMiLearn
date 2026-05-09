import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { lessons } from '@prisma/client';
import { CreateLessonDto, UpdateLessonDto } from './lessons.dto.js';
import { UploadService } from '../../upload/upload.service.js';
import { getStorageContext, STORAGE_ENTITIES } from '../../storage/storage-purposes.js';

@Injectable()
export class LessonsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService,
  ) {}

  async findAll(): Promise<lessons[]> {
    return this.prisma.lessons.findMany({
      include: {
        sections: {
          select: {
            id: true,
            title: true,
            course_id: true,
          }
        },
        exams: true,
      },
      orderBy: {
        order_index: 'asc'
      }
    });
  }

  async findById(id: number): Promise<lessons> {
    const lesson = await this.prisma.lessons.findUnique({
      where: { id },
      include: {
        sections: {
          include: {
            courses: {
              select: {
                id: true,
                title: true,
              }
            }
          }
        },
        exams: true,
      }
    });

    if (!lesson) {
      throw new NotFoundException(`Không tìm thấy bài học với ID ${id}`);
    }

    return lesson;
  }

  async findBySectionId(sectionId: number): Promise<lessons[]> {
    return this.prisma.lessons.findMany({
      where: { section_id: sectionId },
      include: {
        exams: true,
      },
      orderBy: {
        order_index: 'asc'
      }
    });
  }

  async create(createLessonDto: CreateLessonDto): Promise<lessons> {
    const section = await this.prisma.sections.findUnique({
      where: { id: createLessonDto.section_id }
    });

    if (!section) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    return this.prisma.lessons.create({
      data: createLessonDto,
      include: {
        sections: true,
        exams: true,
      }
    });
  }

  async update(id: number, updateLessonDto: UpdateLessonDto): Promise<lessons> {
    const lesson = await this.prisma.lessons.findUnique({ where: { id } });
    
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }

    return this.prisma.lessons.update({
      where: { id },
      data: updateLessonDto,
      include: {
        sections: true,
        exams: true,
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const lesson = await this.prisma.lessons.findUnique({ where: { id } });

    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học để xóa');
    }

    await this.prisma.lessons.delete({
      where: { id }
    });

    return { message: 'Xóa bài học thành công' };
  }

  // Upload lesson video
  async uploadVideo(lessonId: number, file: Express.Multer.File) {
    const lesson = await this.prisma.lessons.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }

    return await this.uploadService.uploadLessonVideo(file, lessonId);
  }

  // Upload lesson audio
  async uploadAudio(lessonId: number, file: Express.Multer.File) {
    const lesson = await this.prisma.lessons.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }

    const context = getStorageContext.lessonAudio();
    return await this.uploadService.uploadFile(file, context.entity, context.purpose, lessonId);
  }

  // Upload lesson block file (images, documents)
  async uploadBlockFile(lessonId: number, file: Express.Multer.File) {
    const lesson = await this.prisma.lessons.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }

    const context = getStorageContext.lessonBlock();
    return await this.uploadService.uploadFile(file, context.entity, context.purpose, lessonId);
  }

  // Delete lesson file
  async deleteFile(fileUrl: string) {
    await this.uploadService.deleteFile(fileUrl);
    return { message: 'Đã xóa file thành công' };
  }
}
