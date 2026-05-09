import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class AwardXpDto {
  @IsInt({ message: 'amount phải là số nguyên' })
  @Min(1, { message: 'amount phải lớn hơn 0' })
  @Type(() => Number)
  amount!: number;

  @IsString({ message: 'source phải là chuỗi' })
  @IsNotEmpty({ message: 'source không được để trống' })
  source!: string;

  @IsString({ message: 'description phải là chuỗi' })
  @IsOptional()
  description?: string;

  @IsInt({ message: 'reference_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  reference_id?: number;
}

export class GetUserXpDto {
  @IsInt({ message: 'user_id phải là số nguyên' })
  @Type(() => Number)
  user_id!: number;
}

export class UserXpResponseDto {
  user_id!: number;
  xp_points!: number;
  level!: number;
  xp_for_current_level!: number;
  xp_for_next_level!: number;
  progress_percentage!: number;
  streak_days!: number;
  last_activity_date!: Date | null;
}

export class LevelUpResponseDto {
  success!: boolean;
  message!: string;
  new_xp!: number;
  new_level!: number;
  leveled_up!: boolean;
  rewards?: {
    xp_gained: number;
    level_gained?: number;
  };
}

export class LeaderboardEntryDto {
  rank!: number;
  user_id!: number;
  full_name!: string;
  avatar_url!: string | null;
  xp_points!: number;
  level!: number;
  streak_days!: number;
}

export class XpLeaderboardResponseDto {
  success!: boolean;
  data!: LeaderboardEntryDto[];
  pagination!: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
