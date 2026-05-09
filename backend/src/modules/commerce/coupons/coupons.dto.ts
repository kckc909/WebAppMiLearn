import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreatecouponsDto {
  @IsString({ message: 'Mã coupons phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Mã coupons không được để trống' })
  @MaxLength(50, { message: 'Mã coupons không được vượt quá 50 ký tự' })
  code!: string;

  @IsNumber({}, { message: 'Phần trăm giảm giá phải là số' })
  @Min(0, { message: 'Phần trăm giảm giá phải từ 0 đến 100' })
  @Max(100, { message: 'Phần trăm giảm giá phải từ 0 đến 100' })
  @IsNotEmpty({ message: 'Phần trăm giảm giá không được để trống' })
  discount_percent!: number;

  @IsInt({ message: 'Số lần sử dụng tối đa phải là số nguyên' })
  @Min(1, { message: 'Số lần sử dụng tối đa phải lớn hơn 0' })
  @IsOptional()
  max_uses?: number;

  @IsOptional()
  expires_at?: Date;

  @IsInt({ message: 'Instructor ID phải là số nguyên' })
  @IsOptional()
  instructor_id?: number;
}

export class UpdatecouponsDto {
  @IsNumber({}, { message: 'Phần trăm giảm giá phải là số' })
  @Min(0, { message: 'Phần trăm giảm giá phải từ 0 đến 100' })
  @Max(100, { message: 'Phần trăm giảm giá phải từ 0 đến 100' })
  @IsOptional()
  discount_percent?: number;

  @IsInt({ message: 'Số lần sử dụng tối đa phải là số nguyên' })
  @Min(1, { message: 'Số lần sử dụng tối đa phải lớn hơn 0' })
  @IsOptional()
  max_uses?: number;

  @IsOptional()
  expires_at?: Date;
}
