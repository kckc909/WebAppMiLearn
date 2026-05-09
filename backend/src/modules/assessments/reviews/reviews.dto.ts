import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @IsInt({ message: 'Course ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Course ID không được để trống' })
  course_id!: number;

  @IsInt({ message: 'User ID phải là số nguyên' })
  @IsNotEmpty({ message: 'User ID không được để trống' })
  user_id!: number;

  @IsInt({ message: 'Đánh giá phải là số nguyên' })
  @Min(1, { message: 'Đánh giá phải từ 1 đến 5 sao' })
  @Max(5, { message: 'Đánh giá phải từ 1 đến 5 sao' })
  @IsNotEmpty({ message: 'Đánh giá không được để trống' })
  rating!: number;

  @IsString({ message: 'Nhận xét phải là chuỗi ký tự' })
  @IsOptional()
  comment?: string;

  @IsBoolean({ message: 'Trạng thái công khai phải là boolean' })
  @IsOptional()
  is_public?: boolean;
}

export class UpdateReviewDto {
  @IsInt({ message: 'Đánh giá phải là số nguyên' })
  @Min(1, { message: 'Đánh giá phải từ 1 đến 5 sao' })
  @Max(5, { message: 'Đánh giá phải từ 1 đến 5 sao' })
  @IsOptional()
  rating?: number;

  @IsString({ message: 'Nhận xét phải là chuỗi ký tự' })
  @IsOptional()
  comment?: string;

  @IsBoolean({ message: 'Trạng thái công khai phải là boolean' })
  @IsOptional()
  is_public?: boolean;
}
