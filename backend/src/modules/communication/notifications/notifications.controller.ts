import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service.js';
import {
  CreateNotificationDto,
  QueryNotificationDto,
  UpdateNotificationDto,
} from './notifications.dto.js';

@Controller('api/notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  async getAllNotifications(@Query() query: QueryNotificationDto) {
    return this.notificationsService.findAll(query);
  }

  @Get('unread-count/:userId')
  async getUnreadCount(@Param('userId', ParseIntPipe) userId: number) {
    return this.notificationsService.getUnreadCount(userId);
  }

  @Get('stats/:userId')
  async getStatsByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.notificationsService.getStatsByUser(userId);
  }

  @Get(':id')
  async getNotificationById(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.findById(id);
  }

  @Post()
  async createNotification(@Body() payload: CreateNotificationDto) {
    return this.notificationsService.create(payload);
  }

  @Put(':id')
  async updateNotification(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateNotificationDto,
  ) {
    return this.notificationsService.update(id, payload);
  }

  @Patch(':id/read')
  async markNotificationAsRead(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.markAsRead(id);
  }

  @Patch('user/:userId/read-all')
  async markAllAsRead(@Param('userId', ParseIntPipe) userId: number) {
    return this.notificationsService.markAllAsRead(userId);
  }

  @Delete(':id')
  async deleteNotification(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.delete(id);
  }
}
