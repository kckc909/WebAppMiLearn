import { Injectable, NotFoundException } from '@nestjs/common';
import { notifications, Prisma } from '@prisma/client';
import { PrismaService } from '../../../prisma.service.js';
import {
  CreateNotificationDto,
  QueryNotificationDto,
  UpdateNotificationDto,
} from './notifications.dto.js';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryNotificationDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.notificationsWhereInput = {};

    if (query.user_id !== undefined) {
      where.user_id = query.user_id;
    }

    if (query.type !== undefined) {
      where.type = query.type;
    }

    if (query.is_read !== undefined) {
      where.is_read = query.is_read;
    }

    if (query.category !== undefined) {
      where.category = query.category;
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.notifications.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          created_at: 'desc',
        },
      }),
      this.prisma.notifications.count({ where }),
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

  async findById(id: number): Promise<notifications> {
    const notification = await this.prisma.notifications.findUnique({
      where: { id },
    });

    if (!notification) {
      throw new NotFoundException(`Không tìm thấy thông báo với ID ${id}`);
    }

    return notification;
  }

  async create(data: CreateNotificationDto): Promise<notifications> {
    return this.prisma.notifications.create({
      data: {
        user_id: data.user_id,
        title: data.title,
        content: data.content,
        type: data.type,
        category: data.category,
        priority: data.priority,
        event_key: data.event_key,
        reference_type: data.reference_type,
        reference_id: data.reference_id,
        action_url: data.action_url,
        data_json: data.data_json,
      },
    });
  }

  async createMany(notifications: CreateNotificationDto[]): Promise<{ count: number }> {
    const result = await this.prisma.notifications.createMany({
      data: notifications.map(n => ({
        user_id: n.user_id,
        title: n.title,
        content: n.content,
        type: n.type,
        category: n.category,
        priority: n.priority,
        event_key: n.event_key,
        reference_type: n.reference_type,
        reference_id: n.reference_id,
        action_url: n.action_url,
        data_json: n.data_json,
      })),
    });

    return result;
  }

  async update(id: number, data: UpdateNotificationDto): Promise<notifications> {
    await this.findById(id);

    return this.prisma.notifications.update({
      where: { id },
      data,
    });
  }

  async markAsRead(id: number): Promise<notifications> {
    await this.findById(id);

    return this.prisma.notifications.update({
      where: { id },
      data: {
        is_read: true,
        read_at: new Date(),
      },
    });
  }

  async markAsSeen(id: number): Promise<notifications> {
    await this.findById(id);

    return this.prisma.notifications.update({
      where: { id },
      data: {
        seen_at: new Date(),
      },
    });
  }

  async markAllAsRead(userId: number): Promise<{ count: number }> {
    const result = await this.prisma.notifications.updateMany({
      where: {
        user_id: userId,
        is_read: false,
      },
      data: {
        is_read: true,
        read_at: new Date(),
      },
    });

    return { count: result.count };
  }

  async delete(id: number): Promise<{ message: string }> {
    await this.findById(id);

    await this.prisma.notifications.delete({
      where: { id },
    });

    return { message: 'Xóa thông báo thành công' };
  }

  async deleteMany(ids: number[]): Promise<{ count: number }> {
    const result = await this.prisma.notifications.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });

    return { count: result.count };
  }

  async getUnreadCount(userId: number): Promise<{ count: number }> {
    const count = await this.prisma.notifications.count({
      where: {
        user_id: userId,
        is_read: false,
      },
    });

    return { count };
  }

  async getStatsByUser(userId: number) {
    const total = await this.prisma.notifications.count({
      where: { user_id: userId },
    });

    const unread = await this.prisma.notifications.count({
      where: { user_id: userId, is_read: false },
    });

    // Get notifications by type
    const allNotifications = await this.prisma.notifications.findMany({
      where: { user_id: userId },
      select: {
        type: true,
        category: true,
      },
    });

    // Group by type manually
    const byType = allNotifications.reduce((acc: any[], notif) => {
      const existing = acc.find(item => item.type === notif.type);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ type: notif.type, count: 1 });
      }
      return acc;
    }, []);

    // Group by category manually
    const byCategory = allNotifications.reduce((acc: any[], notif) => {
      const category = notif.category || 'general';
      const existing = acc.find(item => item.category === category);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ category, count: 1 });
      }
      return acc;
    }, []);

    return {
      total,
      unread,
      byType,
      byCategory,
    };
  }
}
