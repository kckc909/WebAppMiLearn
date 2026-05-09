import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, Max, Min } from 'class-validator';

export class CreateProgressDto {
  @IsInt({ message: 'Enrollment ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Enrollment ID không được để trống' })
  enrollment_id!: number;

  @IsInt({ message: 'Lesson ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Lesson ID không được để trống' })
  lesson_id!: number;

  @IsBoolean({ message: 'Trạng thái hoàn thành phải là boolean' })
  @IsOptional()
  is_completed?: boolean;

  @IsNumber({}, { message: 'Tiến độ phải là số' })
  @Min(0, { message: 'Tiến độ phải từ 0 đến 100' })
  @Max(100, { message: 'Tiến độ phải từ 0 đến 100' })
  @IsOptional()
  progress?: number;

  @IsInt({ message: 'Thời gian học phải là số nguyên' })
  @Min(0, { message: 'Thời gian học phải lớn hơn hoặc bằng 0' })
  @IsOptional()
  time_spent?: number;
}

export class UpdateProgressDto {
  @IsBoolean({ message: 'Trạng thái hoàn thành phải là boolean' })
  @IsOptional()
  is_completed?: boolean;

  @IsNumber({}, { message: 'Tiến độ phải là số' })
  @Min(0, { message: 'Tiến độ phải từ 0 đến 100' })
  @Max(100, { message: 'Tiến độ phải từ 0 đến 100' })
  @IsOptional()
  progress?: number;

  @IsInt({ message: 'Thời gian học phải là số nguyên' })
  @Min(0, { message: 'Thời gian học phải lớn hơn hoặc bằng 0' })
  @IsOptional()
  time_spent?: number;
}
