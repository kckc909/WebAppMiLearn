import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { users } from '@prisma/client';
import { CreateUserDto, UpdateUserDto } from './users.dto.js';
import { UploadService } from '../../upload/upload.service.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService,
  ) { }

  // Lấy danh sách Users (có chứa ID, báo cáo cho Admin)
  async findAll(): Promise<users[]> {
    return this.prisma.users.findMany({
      select: this.getPublicSelectOptions(),
    }) as unknown as users[];
  }

  // Lấy chi tiết 1 User theo ID
  async findById(id: number): Promise<users> {
    const user = await this.prisma.users.findUnique({
      where: { id },
      include: { user_profiles: true },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy người dùng với ID ${id}`);
    }

    return user;
  }

  // Tạo người dùng mới
  async create(createUserDto: CreateUserDto): Promise<Partial<users>> {
    // Kiểm tra email đã tồn tại chưa
    const existingUser = await this.prisma.users.findUnique({
      where: { email: createUserDto.email }
    });

    if (existingUser) {
      throw new BadRequestException('Email này đã được sử dụng');
    }

    // Mã hóa mật khẩu
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);

    // Lưu vào database
    const user = await this.prisma.users.create({
      data: {
        email: createUserDto.email,
        password_hash: hashedPassword,
        full_name: createUserDto.full_name,
        username: createUserDto.username,
      },
      select: this.getPublicSelectOptions(),
    });

    return user;
  }

  // Cập nhật người dùng
  // Có thể dùng cho Admin đổi thông tin hoặc User tự đổi hồ sơ
  async update(id: number, updateUserDto: UpdateUserDto): Promise<Partial<users>> {
    const user = await this.prisma.users.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const emailExists = await this.prisma.users.findUnique({
        where: { email: updateUserDto.email }
      });
      if (emailExists) {
        throw new BadRequestException('Email này đã có người khác sử dụng');
      }
    }

    // Hash lại mật khẩu nếu có truyền password mới
    let dataToUpdate: any = { ...updateUserDto };
    if (updateUserDto.password) {
      const saltRounds = 10;
      dataToUpdate.password_hash = await bcrypt.hash(updateUserDto.password, saltRounds);
      delete dataToUpdate.password;
    }

    const updatedUser = await this.prisma.users.update({
      where: { id },
      data: dataToUpdate,
      select: this.getPublicSelectOptions(),
    });

    return updatedUser;
  }

  // Lấy User trọn vẹn dành cho Auth/Login
  async findByEmailForAuth(email: string): Promise<users | null> {
    return this.prisma.users.findUnique({
      where: { email },
    });
  }

  // Xóa mềm User (Cập nhật deleted_at)
  async softDelete(id: number): Promise<{ message: string }> {
    const user = await this.prisma.users.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng để xóa');
    }

    await this.prisma.users.update({
      where: { id },
      data: { deleted_at: new Date(), status: 0 },
    });

    return { message: 'Xóa người dùng thành công' };
  }

  // Hàm phụ trợ (Utility)
  // Chỉ ẩn cột password_hash để an toàn
  private getPublicSelectOptions() {
    return {
      id: true,
      email: true,
      username: true,
      full_name: true,
      avatar_url: true,
      role: true,
      status: true,
      created_at: true,
      deleted_at: true,
    };
  }

  // UserProfile methods
  async findProfileByUserId(userId: number) {
    return this.prisma.user_profiles.findUnique({
      where: { user_id: userId },
      include: { users: true },
    });
  }

  async createProfile(userId: number, data: any) {
    return this.prisma.user_profiles.create({
      data: { user_id: userId, ...data },
    });
  }

  async updateProfile(userId: number, data: any) {
    return this.prisma.user_profiles.upsert({
      where: { user_id: userId },
      update: data,
      create: { user_id: userId, ...data },
    });
  }

  // Upload avatar for user
  async uploadAvatar(userId: number, file: Express.Multer.File) {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const uploadedFile = await this.uploadService.uploadAvatar(file, userId);

    // Delete old avatar if exists
    if (user.avatar_url) {
      await this.uploadService.deleteFile(user.avatar_url);
    }

    // Update user with new avatar URL
    await this.prisma.users.update({
      where: { id: userId },
      data: { avatar_url: uploadedFile.url },
    });

    return uploadedFile;
  }

  // Delete avatar
  async deleteAvatar(userId: number) {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    if (user.avatar_url) {
      await this.uploadService.deleteFile(user.avatar_url);
    }

    await this.prisma.users.update({
      where: { id: userId },
      data: { avatar_url: null },
    });

    return { message: 'Đã xóa avatar thành công' };
  }

  // XP and Level Management
  async addXp(userId: number, xpAmount: number, source: string = 'general') {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const currentXp = (user.xp_points || 0) + xpAmount;
    const newLevel = this.calculateLevel(currentXp);

    await this.prisma.users.update({
      where: { id: userId },
      data: {
        xp_points: currentXp,
        level: newLevel,
        last_activity_date: new Date(),
      },
    });

    return { xpAdded: xpAmount, currentXp, newLevel };
  }

  private calculateLevel(xpPoints: number): number {
    // Simple level calculation: 100 XP per level
    return Math.floor(xpPoints / 100) + 1;
  }

  async updateStreak(userId: number) {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const today = new Date();
    const lastActivity = user.last_activity_date ? new Date(user.last_activity_date) : null;

    let newStreak = user.streak_days || 0;

    if (lastActivity) {
      const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));

      if (daysDiff === 1) {
        // Consecutive day
        newStreak += 1;
      } else if (daysDiff > 1) {
        // Streak broken
        newStreak = 1;
      }
      // daysDiff === 0 means same day, no change
    } else {
      // First activity
      newStreak = 1;
    }

    await this.prisma.users.update({
      where: { id: userId },
      data: {
        streak_days: newStreak,
        last_activity_date: today,
      },
    });

    return { streakDays: newStreak };
  }

  // Wallet Management
  async getWalletBalance(userId: number): Promise<number> {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: { wallet_balance: true }
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    return Number(user.wallet_balance || 0);
  }

  async updateWalletBalance(userId: number, amount: number, type: 'credit' | 'debit') {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const currentBalance = Number(user.wallet_balance || 0);
    const newBalance = type === 'credit' ? currentBalance + amount : currentBalance - amount;

    if (newBalance < 0) {
      throw new BadRequestException('Số dư không đủ');
    }

    await this.prisma.users.update({
      where: { id: userId },
      data: { wallet_balance: newBalance },
    });

    return { previousBalance: currentBalance, newBalance, amount, type };
  }

  // Leaderboard Methods
  async getLeaderboard(limit: number = 10) {
    return this.prisma.users.findMany({
      where: { role: 'STUDENT', status: 1 },
      select: {
        id: true,
        full_name: true,
        avatar_url: true,
        xp_points: true,
        level: true,
        streak_days: true,
      },
      orderBy: { xp_points: 'desc' },
      take: limit,
    });
  }

  async getUserRank(userId: number) {
    const userRank: any = await this.prisma.$queryRaw`
      SELECT rank, total_users
      FROM (
        SELECT 
          id,
          RANK() OVER (ORDER BY xp_points DESC) as rank,
          COUNT(*) OVER () as total_users
        FROM users 
        WHERE role = 'STUDENT' AND status = 1
      ) as ranked_users
      WHERE id = ${userId}
    `;

    return userRank[0] || null;
  }
}
