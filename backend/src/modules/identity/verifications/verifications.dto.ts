import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { instructor_verifications_status } from '@prisma/client';

export class CreateVerificationDto {
  @IsInt({ message: 'User ID phải là số nguyên' })
  @IsNotEmpty({ message: 'User ID không được để trống' })
  user_id!: number;

  @IsString({ message: 'Kinh nghiệm phải là chuỗi ký tự' })
  @IsOptional()
  experience?: string;

  @IsString({ message: 'Học vấn phải là chuỗi ký tự' })
  @IsOptional()
  education?: string;

  @IsString({ message: 'URL tài liệu phải là chuỗi ký tự' })
  @IsOptional()
  documents_url?: string;
}

export class UpdateVerificationDto {
  @IsEnum(instructor_verifications_status, { message: 'Trạng thái không hợp lệ' })
  @IsOptional()
  status?: instructor_verifications_status;

  @IsString({ message: 'Lý do từ chối phải là chuỗi ký tự' })
  @IsOptional()
  rejection_reason?: string;

  @IsInt({ message: 'Reviewed by phải là số nguyên' })
  @IsOptional()
  reviewed_by?: number;
}
