import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import {
  AwardXpDto,
  LevelUpResponseDto,
  UserXpResponseDto,
  XpLeaderboardResponseDto,
} from './xp.dto.js';

@Injectable()
export class XpService {
  constructor(private readonly prisma: PrismaService) {}

  // XP cần cho mỗi level (công thức: level * 100)
  private getXpForLevel(level: number): number {
    return level * 100;
  }

  // Tính level từ tổng XP
  private calculateLevelFromXp(totalXp: number): number {
    let level = 1;
    let xpNeeded = 0;

    while (xpNeeded <= totalXp) {
      level++;
      xpNeeded += this.getXpForLevel(level);
    }

    return level - 1;
  }

  // Lấy thông tin XP của user
  async getUserXp(userId: number): Promise<UserXpResponseDto> {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        xp_points: true,
        level: true,
        streak_days: true,
        last_activity_date: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID ${userId}`);
    }

    const currentLevel = user.level || 1;
    const currentXp = user.xp_points || 0;

    // Tính XP đã dùng cho các level trước
    let xpUsedForPreviousLevels = 0;
    for (let i = 1; i < currentLevel; i++) {
      xpUsedForPreviousLevels += this.getXpForLevel(i + 1);
    }

    // XP hiện tại trong level này
    const xpForCurrentLevel = currentXp - xpUsedForPreviousLevels;
    const xpForNextLevel = this.getXpForLevel(currentLevel + 1);
    const progressPercentage = Math.min(
      100,
      Math.floor((xpForCurrentLevel / xpForNextLevel) * 100),
    );

    return {
      user_id: user.id,
      xp_points: currentXp,
      level: currentLevel,
      xp_for_current_level: xpForCurrentLevel,
      xp_for_next_level: xpForNextLevel,
      progress_percentage: progressPercentage,
      streak_days: user.streak_days || 0,
      last_activity_date: user.last_activity_date,
    };
  }

  // Thêm XP cho user
  async awardXp(userId: number, awardXpDto: AwardXpDto): Promise<LevelUpResponseDto> {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        xp_points: true,
        level: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID ${userId}`);
    }

    const oldXp = user.xp_points || 0;
    const oldLevel = user.level || 1;
    const newXp = oldXp + awardXpDto.amount;
    const newLevel = this.calculateLevelFromXp(newXp);
    const leveledUp = newLevel > oldLevel;

    // Cập nhật XP và level
    await this.prisma.users.update({
      where: { id: userId },
      data: {
        xp_points: newXp,
        level: newLevel,
        last_activity_date: new Date(),
      },
    });

    return {
      success: true,
      message: leveledUp
        ? `Chúc mừng! Bạn đã lên level ${newLevel}!`
        : `Bạn đã nhận ${awardXpDto.amount} XP`,
      new_xp: newXp,
      new_level: newLevel,
      leveled_up: leveledUp,
      rewards: {
        xp_gained: awardXpDto.amount,
        level_gained: leveledUp ? newLevel - oldLevel : undefined,
      },
    };
  }

  // Cập nhật streak (chuỗi ngày hoạt động liên tục)
  async updateStreak(userId: number): Promise<{ streak_days: number }> {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        streak_days: true,
        last_activity_date: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID ${userId}`);
    }

    const now = new Date();
    const lastActivity = user.last_activity_date;
    let newStreakDays = user.streak_days || 0;

    if (!lastActivity) {
      // Lần đầu hoạt động
      newStreakDays = 1;
    } else {
      const daysDiff = Math.floor(
        (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (daysDiff === 0) {
        // Cùng ngày, không thay đổi streak
        return { streak_days: newStreakDays };
      } else if (daysDiff === 1) {
        // Ngày liên tiếp, tăng streak
        newStreakDays += 1;
      } else {
        // Bỏ lỡ ngày, reset streak
        newStreakDays = 1;
      }
    }

    await this.prisma.users.update({
      where: { id: userId },
      data: {
        streak_days: newStreakDays,
        last_activity_date: now,
      },
    });

    return { streak_days: newStreakDays };
  }

  // Lấy bảng xếp hạng XP
  async getXpLeaderboard(
    page = 1,
    limit = 10,
  ): Promise<XpLeaderboardResponseDto> {
    const skip = (page - 1) * limit;

    const [users, total] = await this.prisma.$transaction([
      this.prisma.users.findMany({
        where: {
          deleted_at: null,
        },
        select: {
          id: true,
          full_name: true,
          avatar_url: true,
          xp_points: true,
          level: true,
          streak_days: true,
        },
        orderBy: [{ xp_points: 'desc' }, { level: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.users.count({
        where: {
          deleted_at: null,
        },
      }),
    ]);

    const leaderboard = users.map((user, index) => ({
      rank: skip + index + 1,
      user_id: user.id,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
      xp_points: user.xp_points || 0,
      level: user.level || 1,
      streak_days: user.streak_days || 0,
    }));

    return {
      success: true,
      data: leaderboard,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Lấy rank của user trong bảng xếp hạng
  async getUserRank(userId: number): Promise<{ rank: number; total_users: number }> {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: { xp_points: true },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID ${userId}`);
    }

    const rank = await this.prisma.users.count({
      where: {
        deleted_at: null,
        xp_points: {
          gt: user.xp_points || 0,
        },
      },
    });

    const totalUsers = await this.prisma.users.count({
      where: {
        deleted_at: null,
      },
    });

    return {
      rank: rank + 1,
      total_users: totalUsers,
    };
  }

  // Reset streak của user (admin function)
  async resetStreak(userId: number): Promise<{ message: string }> {
    await this.prisma.users.update({
      where: { id: userId },
      data: {
        streak_days: 0,
      },
    });

    return { message: 'Đã reset streak thành công' };
  }

  // Thống kê XP của user
  async getUserXpStats(userId: number) {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        xp_points: true,
        level: true,
        streak_days: true,
        last_activity_date: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy user với ID ${userId}`);
    }

    const xpInfo = await this.getUserXp(userId);
    const rankInfo = await this.getUserRank(userId);

    // Tính số ngày đã tham gia
    const daysSinceJoined = Math.floor(
      (new Date().getTime() - user.created_at.getTime()) / (1000 * 60 * 60 * 24),
    );

    // Tính XP trung bình mỗi ngày
    const avgXpPerDay =
      daysSinceJoined > 0 ? Math.floor((user.xp_points || 0) / daysSinceJoined) : 0;

    return {
      ...xpInfo,
      rank: rankInfo.rank,
      total_users: rankInfo.total_users,
      days_since_joined: daysSinceJoined,
      avg_xp_per_day: avgXpPerDay,
    };
  }
}
