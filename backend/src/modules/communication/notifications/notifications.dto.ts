import { notifications_type } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateNotificationDto {
  @IsInt({ message: 'user_id phải là số nguyên' })
  @Type(() => Number)
  user_id!: number;

  @IsString({ message: 'title phải là chuỗi' })
  @IsNotEmpty({ message: 'title không được để trống' })
  @MaxLength(255, { message: 'title không được vượt quá 255 ký tự' })
  title!: string;

  @IsString({ message: 'content phải là chuỗi' })
  @IsOptional()
  content?: string;

  @IsEnum(notifications_type, { message: 'type không hợp lệ' })
  @IsOptional()
  type?: notifications_type;

  @IsString({ message: 'category phải là chuỗi' })
  @IsOptional()
  @MaxLength(50, { message: 'category không được vượt quá 50 ký tự' })
  category?: string;

  @IsString({ message: 'priority phải là chuỗi' })
  @IsOptional()
  @MaxLength(20, { message: 'priority không được vượt quá 20 ký tự' })
  priority?: string;

  @IsString({ message: 'event_key phải là chuỗi' })
  @IsNotEmpty({ message: 'event_key không được để trống' })
  @MaxLength(100, { message: 'event_key không được vượt quá 100 ký tự' })
  event_key!: string;

  @IsString({ message: 'reference_type phải là chuỗi' })
  @IsOptional()
  @MaxLength(50, { message: 'reference_type không được vượt quá 50 ký tự' })
  reference_type?: string;

  @IsInt({ message: 'reference_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  reference_id?: number;

  @IsString({ message: 'action_url phải là chuỗi' })
  @IsOptional()
  @MaxLength(500, { message: 'action_url không được vượt quá 500 ký tự' })
  action_url?: string;

  @IsOptional()
  data_json?: any;
}

export class UpdateNotificationDto {
  @IsString({ message: 'title phải là chuỗi' })
  @IsOptional()
  @MaxLength(255, { message: 'title không được vượt quá 255 ký tự' })
  title?: string;

  @IsString({ message: 'content phải là chuỗi' })
  @IsOptional()
  content?: string;

  @IsEnum(notifications_type, { message: 'type không hợp lệ' })
  @IsOptional()
  type?: notifications_type;

  @IsString({ message: 'category phải là chuỗi' })
  @IsOptional()
  @MaxLength(50, { message: 'category không được vượt quá 50 ký tự' })
  category?: string;

  @IsString({ message: 'priority phải là chuỗi' })
  @IsOptional()
  @MaxLength(20, { message: 'priority không được vượt quá 20 ký tự' })
  priority?: string;

  @IsString({ message: 'event_key phải là chuỗi' })
  @IsOptional()
  @MaxLength(100, { message: 'event_key không được vượt quá 100 ký tự' })
  event_key?: string;

  @IsString({ message: 'reference_type phải là chuỗi' })
  @IsOptional()
  @MaxLength(50, { message: 'reference_type không được vượt quá 50 ký tự' })
  reference_type?: string;

  @IsInt({ message: 'reference_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  reference_id?: number;

  @IsString({ message: 'action_url phải là chuỗi' })
  @IsOptional()
  @MaxLength(500, { message: 'action_url không được vượt quá 500 ký tự' })
  action_url?: string;
}

export class QueryNotificationDto {
  @IsInt({ message: 'user_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  user_id?: number;

  @IsEnum(notifications_type, { message: 'type không hợp lệ' })
  @IsOptional()
  type?: notifications_type;

  @IsString({ message: 'category phải là chuỗi' })
  @IsOptional()
  @MaxLength(50, { message: 'category không được vượt quá 50 ký tự' })
  category?: string;

  @IsBoolean({ message: 'is_read phải là true/false' })
  @Type(() => Boolean)
  @IsOptional()
  is_read?: boolean;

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
