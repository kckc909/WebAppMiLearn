import { Injectable, NotFoundException } from '@nestjs/common';
import { lesson_discussions, Prisma } from '@prisma/client';
import { PrismaService } from '../../../prisma.service.js';
import {
  CreateLessonDiscussionDto,
  QueryLessonDiscussionDto,
  UpdateLessonDiscussionDto,
} from './lesson-discussions.dto.js';

@Injectable()
export class LessonDiscussionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryLessonDiscussionDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.lesson_discussionsWhereInput = {};

    if (query.lesson_id !== undefined) {
      where.lesson_id = query.lesson_id;
    }

    if (query.user_id !== undefined) {
      where.user_id = query.user_id;
    }

    if (query.parent_id !== undefined) {
      where.parent_id = query.parent_id;
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.lesson_discussions.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          created_at: 'desc',
        },
        include: {
          users: {
            select: {
              id: true,
              full_name: true,
              avatar_url: true,
            },
          },
          lessons: {
            select: {
              id: true,
              title: true,
            },
          },
          other_lesson_discussions: {
            include: {
              users: {
                select: {
                  id: true,
                  full_name: true,
                  avatar_url: true,
                },
              },
            },
            orderBy: {
              created_at: 'asc',
            },
          },
        },
      }),
      this.prisma.lesson_discussions.count({ where }),
    ]);

    return {
      success: true,
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: number): Promise<lesson_discussions> {
    const discussion = await this.prisma.lesson_discussions.findUnique({
      where: { id },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          },
        },
        lessons: {
          select: {
            id: true,
            title: true,
          },
        },
        other_lesson_discussions: {
          include: {
            users: {
              select: {
                id: true,
                full_name: true,
                avatar_url: true,
              },
            },
          },
          orderBy: {
            created_at: 'asc',
          },
        },
      },
    });

    if (!discussion) {
      throw new NotFoundException(`Không tìm thấy thảo luận với ID ${id}`);
    }

    return discussion;
  }

  async create(data: CreateLessonDiscussionDto): Promise<lesson_discussions> {
    return this.prisma.lesson_discussions.create({
      data: {
        lesson_id: data.lesson_id,
        user_id: data.user_id,
        content: data.content,
        parent_id: data.parent_id,
        video_timestamp: data.video_timestamp,
      },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          },
        },
      },
    });
  }

  async update(
    id: number,
    data: UpdateLessonDiscussionDto,
  ): Promise<lesson_discussions> {
    await this.findById(id);

    return this.prisma.lesson_discussions.update({
      where: { id },
      data,
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          },
        },
      },
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    await this.findById(id);

    await this.prisma.lesson_discussions.delete({
      where: { id },
    });

    return { message: 'Xóa thảo luận thành công' };
  }

  async getReplies(parentId: number) {
    const replies = await this.prisma.lesson_discussions.findMany({
      where: {
        parent_id: parentId,
      },
      orderBy: {
        created_at: 'asc',
      },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          },
        },
      },
    });

    return {
      success: true,
      data: replies,
    };
  }

  async getByLesson(lessonId: number) {
    const discussions = await this.prisma.lesson_discussions.findMany({
      where: {
        lesson_id: lessonId,
        parent_id: null, // Only get top-level discussions
      },
      orderBy: {
        created_at: 'desc',
      },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true,
          },
        },
        other_lesson_discussions: {
          include: {
            users: {
              select: {
                id: true,
                full_name: true,
                avatar_url: true,
              },
            },
          },
          orderBy: {
            created_at: 'asc',
          },
        },
      },
    });

    return {
      success: true,
      data: discussions,
    };
  }
}
