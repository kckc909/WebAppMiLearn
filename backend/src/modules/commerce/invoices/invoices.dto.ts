import { IsDecimal, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { invoices_status } from '@prisma/client';

export class CreateinvoicesDto {
  @IsInt({ message: 'User ID phải là số nguyên' })
  @IsNotEmpty({ message: 'User ID không được để trống' })
  user_id!: number;

  @IsNotEmpty({ message: 'Tổng tiền không được để trống' })
  total_amount!: number;

  @IsNotEmpty({ message: 'Subtotal không được để trống' })
  subtotal!: number;

  @IsOptional()
  discount?: number;

  @IsOptional()
  tax?: number;

  @IsString({ message: 'Phương thức thanh toán phải là chuỗi ký tự' })
  @MaxLength(50, { message: 'Phương thức thanh toán không được vượt quá 50 ký tự' })
  @IsOptional()
  payment_method?: string;

  @IsEnum(invoices_status, { message: 'Trạng thái không hợp lệ' })
  @IsOptional()
  status?: invoices_status;
}

export class UpdateinvoicesDto {
  @IsString({ message: 'Phương thức thanh toán phải là chuỗi ký tự' })
  @MaxLength(50, { message: 'Phương thức thanh toán không được vượt quá 50 ký tự' })
  @IsOptional()
  payment_method?: string;

  @IsEnum(invoices_status, { message: 'Trạng thái không hợp lệ' })
  @IsOptional()
  status?: invoices_status;
}
