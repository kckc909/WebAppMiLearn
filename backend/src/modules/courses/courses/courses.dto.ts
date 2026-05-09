import { IsInt, IsString, IsOptional, IsBoolean, IsNumber, IsEnum, IsObject, Min } from 'class-validator';

enum CourseStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  PUBLISHED = 'PUBLISHED',
  REJECTED = 'REJECTED',
  ARCHIVED = 'ARCHIVED',
}

export class CreateCourseDto {
  @IsInt({ message: 'instructor_id phải là số nguyên' })
  instructor_id: number;

  @IsInt({ message: 'category_id phải là số nguyên' })
  category_id: number;

  @IsString({ message: 'title phải là chuỗi' })
  title: string;

  @IsString({ message: 'slug phải là chuỗi' })
  slug: string;

  @IsString({ message: 'short_description phải là chuỗi' })
  @IsOptional()
  short_description?: string;

  @IsString({ message: 'description phải là chuỗi' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'level phải là chuỗi' })
  @IsOptional()
  level?: string;

  @IsString({ message: 'language phải là chuỗi' })
  @IsOptional()
  language?: string;

  @IsNumber({}, { message: 'price phải là số' })
  @Min(0, { message: 'price phải >= 0' })
  price: number;

  @IsNumber({}, { message: 'discount_price phải là số' })
  @Min(0, { message: 'discount_price phải >= 0' })
  @IsOptional()
  discount_price?: number;

  @IsEnum(CourseStatus, { message: 'status không hợp lệ' })
  @IsOptional()
  status?: CourseStatus;

  @IsInt({ message: 'parent_course_id phải là số nguyên' })
  @IsOptional()
  parent_course_id?: number;

  @IsBoolean({ message: 'is_ai_generated phải là boolean' })
  @IsOptional()
  is_ai_generated?: boolean;

  @IsBoolean({ message: 'ai_flagged phải là boolean' })
  @IsOptional()
  ai_flagged?: boolean;

  @IsString({ message: 'review_notes phải là chuỗi' })
  @IsOptional()
  review_notes?: string;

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

export class UpdateCourseDto {
  @IsInt({ message: 'category_id phải là số nguyên' })
  @IsOptional()
  category_id?: number;

  @IsString({ message: 'title phải là chuỗi' })
  @IsOptional()
  title?: string;

  @IsString({ message: 'slug phải là chuỗi' })
  @IsOptional()
  slug?: string;

  @IsString({ message: 'short_description phải là chuỗi' })
  @IsOptional()
  short_description?: string;

  @IsString({ message: 'description phải là chuỗi' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'level phải là chuỗi' })
  @IsOptional()
  level?: string;

  @IsString({ message: 'language phải là chuỗi' })
  @IsOptional()
  language?: string;

  @IsNumber({}, { message: 'price phải là số' })
  @Min(0, { message: 'price phải >= 0' })
  @IsOptional()
  price?: number;

  @IsNumber({}, { message: 'discount_price phải là số' })
  @Min(0, { message: 'discount_price phải >= 0' })
  @IsOptional()
  discount_price?: number;

  @IsEnum(CourseStatus, { message: 'status không hợp lệ' })
  @IsOptional()
  status?: CourseStatus;

  @IsBoolean({ message: 'ai_flagged phải là boolean' })
  @IsOptional()
  ai_flagged?: boolean;

  @IsString({ message: 'review_notes phải là chuỗi' })
  @IsOptional()
  review_notes?: string;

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


export class CreateCourseReviewLogDto {
  @IsInt({ message: 'course_id phải là số nguyên' })
  course_id: number;

  @IsInt({ message: 'admin_id phải là số nguyên' })
  admin_id: number;

  @IsBoolean({ message: 'is_ai_review phải là boolean' })
  @IsOptional()
  is_ai_review?: boolean;

  @IsString({ message: 'action phải là chuỗi' })
  action: string;

  @IsString({ message: 'notes phải là chuỗi' })
  @IsOptional()
  notes?: string;
}
