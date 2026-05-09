import { IsInt, IsString, IsOptional, IsNumber, IsEnum, IsBoolean, Min, Max } from 'class-validator';
import { courses_status } from '@prisma/client';

export class CreateInstructorCourseDto {
  @IsInt({ message: 'category_id phải là số nguyên' })
  @IsOptional()
  category_id?: number;

  @IsString({ message: 'title phải là chuỗi' })
  title: string;

  @IsString({ message: 'description phải là chuỗi' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'short_description phải là chuỗi' })
  @IsOptional()
  short_description?: string;

  @IsString({ message: 'level phải là chuỗi' })
  @IsOptional()
  level?: string;

  @IsString({ message: 'language phải là chuỗi' })
  @IsOptional()
  language?: string;

  @IsNumber({}, { message: 'price phải là số' })
  @Min(0, { message: 'price phải >= 0' })
  @Max(99999999, { message: 'price không được vượt quá 99,999,999' })
  price: number;

  @IsNumber({}, { message: 'discount_price phải là số' })
  @Min(0, { message: 'discount_price phải >= 0' })
  @IsOptional()
  discount_price?: number;

  @IsString({ message: 'thumbnail_url phải là chuỗi' })
  @IsOptional()
  thumbnail_url?: string;

  @IsBoolean({ message: 'allow_preview phải là boolean' })
  @IsOptional()
  allow_preview?: boolean;

  @IsOptional()
  requirements?: any;

  @IsOptional()
  what_you_will_learn?: any;
}

export class UpdateInstructorCourseDto {
  @IsInt({ message: 'category_id phải là số nguyên' })
  @IsOptional()
  category_id?: number;

  @IsString({ message: 'title phải là chuỗi' })
  @IsOptional()
  title?: string;

  @IsString({ message: 'description phải là chuỗi' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'short_description phải là chuỗi' })
  @IsOptional()
  short_description?: string;

  @IsString({ message: 'level phải là chuỗi' })
  @IsOptional()
  level?: string;

  @IsString({ message: 'language phải là chuỗi' })
  @IsOptional()
  language?: string;

  @IsNumber({}, { message: 'price phải là số' })
  @Min(0, { message: 'price phải >= 0' })
  @Max(99999999, { message: 'price không được vượt quá 99,999,999' })
  @IsOptional()
  price?: number;

  @IsNumber({}, { message: 'discount_price phải là số' })
  @Min(0, { message: 'discount_price phải >= 0' })
  @IsOptional()
  discount_price?: number;

  @IsString({ message: 'thumbnail_url phải là chuỗi' })
  @IsOptional()
  thumbnail_url?: string;

  @IsBoolean({ message: 'allow_preview phải là boolean' })
  @IsOptional()
  allow_preview?: boolean;

  @IsOptional()
  requirements?: any;

  @IsOptional()
  what_you_will_learn?: any;
}

export class GetInstructorCoursesDto {
  @IsOptional()
  page?: number = 1;

  @IsInt({ message: 'limit phải là số nguyên' })
  @Min(1, { message: 'limit phải >= 1' })
  @Max(100, { message: 'limit không được vượt quá 100' })
  @IsOptional()
  limit?: number = 10;

  @IsEnum(courses_status, { message: 'status không hợp lệ' })
  @IsOptional()
  status?: courses_status;

  @IsBoolean({ message: 'include_stats phải là boolean' })
  @IsOptional()
  include_stats?: boolean = false;
}

export class GetCourseStudentsDto {
  @IsInt({ message: 'page phải là số nguyên' })
  @IsOptional()
  page?: number = 1;

  @IsInt({ message: 'limit phải là số nguyên' })
  @Min(1, { message: 'limit phải >= 1' })
  @Max(100, { message: 'limit không được vượt quá 100' })
  @IsOptional()
  limit?: number = 10;

  @IsString({ message: 'search phải là chuỗi' })
  @IsOptional()
  search?: string;
}
