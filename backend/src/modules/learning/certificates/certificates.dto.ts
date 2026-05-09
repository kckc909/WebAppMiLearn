import { IsInt, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateCertificateDto {
  @IsInt()
  student_id: number;

  @IsInt()
  course_id: number;

  @IsString()
  certificate_code: string;

  @IsOptional()
  @IsString()
  certificate_url?: string;

  @IsOptional()
  @IsDateString()
  issued_at?: string;
}

export class ClaimCertificateDto {
  @IsInt()
  student_id: number;

  @IsInt()
  course_id: number;
}
