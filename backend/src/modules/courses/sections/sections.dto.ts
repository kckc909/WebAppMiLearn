import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateSectionDto {
  @IsInt({ message: 'Course ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Course ID không được để trống' })
  course_id!: number;

  @IsString({ message: 'Tiêu đề phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Tiêu đề không được để trống' })
  @MaxLength(255, { message: 'Tiêu đề không được vượt quá 255 ký tự' })
  title!: string;

  @IsInt({ message: 'Thứ tự phải là số nguyên' })
  @Min(0, { message: 'Thứ tự phải lớn hơn hoặc bằng 0' })
  @IsOptional()
  order_index?: number;

  @IsString({ message: 'Mô tả phải là chuỗi ký tự' })
  @IsOptional()
  description?: string;
}

export class UpdateSectionDto {
  @IsString({ message: 'Tiêu đề phải là chuỗi ký tự' })
  @IsOptional()
  @MaxLength(255, { message: 'Tiêu đề không được vượt quá 255 ký tự' })
  title?: string;

  @IsInt({ message: 'Thứ tự phải là số nguyên' })
  @Min(0, { message: 'Thứ tự phải lớn hơn hoặc bằng 0' })
  @IsOptional()
  order_index?: number;

  @IsString({ message: 'Mô tả phải là chuỗi ký tự' })
  @IsOptional()
  description?: string;
}
