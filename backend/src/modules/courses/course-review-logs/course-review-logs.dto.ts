import { IsInt, IsBoolean, IsString, IsOptional } from 'class-validator';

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
