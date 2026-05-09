import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateLessonDiscussionDto {
  @IsInt({ message: 'lesson_id phải là số nguyên' })
  @Type(() => Number)
  lesson_id!: number;

  @IsInt({ message: 'user_id phải là số nguyên' })
  @Type(() => Number)
  user_id!: number;

  @IsString({ message: 'content phải là chuỗi' })
  @IsNotEmpty({ message: 'content không được để trống' })
  content!: string;

  @IsInt({ message: 'parent_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  parent_id?: number;

  @IsInt({ message: 'video_timestamp phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  video_timestamp?: number;
}

export class UpdateLessonDiscussionDto {
  @IsString({ message: 'content phải là chuỗi' })
  @IsOptional()
  content?: string;

  @IsInt({ message: 'video_timestamp phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  video_timestamp?: number;
}

export class QueryLessonDiscussionDto {
  @IsInt({ message: 'lesson_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  lesson_id?: number;

  @IsInt({ message: 'user_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  user_id?: number;

  @IsInt({ message: 'parent_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  parent_id?: number;

  @IsInt({ message: 'page phải là số nguyên' })
  @Type(() => Number)
  @Min(1, { message: 'page phải lớn hơn hoặc bằng 1' })
  @IsOptional()
  page?: number = 1;

  @IsInt({ message: 'limit phải là số nguyên' })
  @Type(() => Number)
  @Min(1, { message: 'limit phải lớn hơn hoặc bằng 1' })
  @IsOptional()
  limit?: number = 10;
}
