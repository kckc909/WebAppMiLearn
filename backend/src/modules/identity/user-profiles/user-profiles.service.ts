import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateUserProfileDto, UpdateUserProfileDto } from './user-profiles.dto.js';

@Injectable()
export class UserProfilesService {
  constructor(private prisma: PrismaService) {}

  async findByUserId(userId: number) {
    return this.prisma.user_profiles.findUnique({
      where: { user_id: userId },
      include: { users: true },
    });
  }

  async create(userId: number, data: CreateUserProfileDto) {
    return this.prisma.user_profiles.create({
      data: { user_id: userId, ...data },
    });
  }

  async update(userId: number, data: UpdateUserProfileDto) {
    return this.prisma.user_profiles.upsert({
      where: { user_id: userId },
      update: data,
      create: { user_id: userId, ...data },
    });
  }

  async delete(userId: number) {
    return this.prisma.user_profiles.delete({
      where: { user_id: userId },
    });
  }
}
