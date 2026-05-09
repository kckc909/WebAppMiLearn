import { course_enrollments_status } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  Max,
  Min,
} from 'class-validator';

export class CreateEnrollmentDto {
  @IsInt({ message: 'course_id phải là số nguyên' })
  @Type(() => Number)
  course_id!: number;

  @IsInt({ message: 'student_id phải là số nguyên' })
  @Type(() => Number)
  student_id!: number;
}

export class UpdateEnrollmentDto {
  @IsNumber({}, { message: 'progress phải là số' })
  @Min(0, { message: 'progress phải >= 0' })
  @Max(100, { message: 'progress phải <= 100' })
  @Type(() => Number)
  @IsOptional()
  progress?: number;

  @IsEnum(course_enrollments_status, { message: 'status không hợp lệ' })
  @IsOptional()
  status?: course_enrollments_status;
}

export class QueryEnrollmentDto {
  @IsInt({ message: 'course_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  course_id?: number;

  @IsInt({ message: 'student_id phải là số nguyên' })
  @Type(() => Number)
  @IsOptional()
  student_id?: number;

  @IsEnum(course_enrollments_status, { message: 'status không hợp lệ' })
  @IsOptional()
  status?: course_enrollments_status;

  @IsInt({ message: 'page phải là số nguyên' })
  @Type(() => Number)
  @Min(1, { message: 'page phải >= 1' })
  @IsOptional()
  page?: number = 1;

  @IsInt({ message: 'limit phải là số nguyên' })
  @Type(() => Number)
  @Min(1, { message: 'limit phải >= 1' })
  @IsOptional()
  limit?: number = 10;
}
