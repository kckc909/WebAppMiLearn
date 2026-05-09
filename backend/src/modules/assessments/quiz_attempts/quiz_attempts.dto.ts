import { IsInt, IsObject, IsNumber, IsString, IsOptional, Min, Max } from 'class-validator';

export class CreateQuizAttemptDto {
  @IsInt({ message: 'exam_id phải là số nguyên' })
  exam_id: number;

  @IsInt({ message: 'student_id phải là số nguyên' })
  student_id: number;

  @IsObject({ message: 'submission_data phải là object' })
  submission_data: any;

  @IsNumber({}, { message: 'score phải là số' })
  @Min(0, { message: 'score phải >= 0' })
  @Max(100, { message: 'score phải <= 100' })
  score: number;

  @IsString({ message: 'feedback phải là chuỗi' })
  @IsOptional()
  feedback?: string;
}

export class UpdateQuizAttemptDto {
  @IsNumber({}, { message: 'score phải là số' })
  @Min(0, { message: 'score phải >= 0' })
  @Max(100, { message: 'score phải <= 100' })
  @IsOptional()
  score?: number;

  @IsString({ message: 'feedback phải là chuỗi' })
  @IsOptional()
  feedback?: string;
}
