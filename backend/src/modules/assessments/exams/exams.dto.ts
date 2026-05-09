import { IsInt, IsBoolean, IsOptional, IsObject, IsString, IsNumber, Min, Max } from 'class-validator';

export class CreateExamDto {
  @IsInt({ message: 'lesson_id phải là số nguyên' })
  lesson_id: number;

  @IsObject({ message: 'config phải là object' })
  config: any;

  @IsBoolean({ message: 'is_ai_generated phải là boolean' })
  @IsOptional()
  is_ai_generated?: boolean;
}

export class UpdateExamDto {
  @IsObject({ message: 'config phải là object' })
  @IsOptional()
  config?: any;

  @IsBoolean({ message: 'is_ai_generated phải là boolean' })
  @IsOptional()
  is_ai_generated?: boolean;
}

export class CreateQuestionDto {
  @IsInt({ message: 'exam_id phải là số nguyên' })
  exam_id: number;

  @IsString({ message: 'question_type phải là chuỗi' })
  question_type: string;

  @IsString({ message: 'content phải là chuỗi' })
  content: string;

  @IsObject({ message: 'answers_data phải là object' })
  answers_data: any;
}

export class UpdateQuestionDto {
  @IsString({ message: 'question_type phải là chuỗi' })
  @IsOptional()
  question_type?: string;

  @IsString({ message: 'content phải là chuỗi' })
  @IsOptional()
  content?: string;

  @IsObject({ message: 'answers_data phải là object' })
  @IsOptional()
  answers_data?: any;
}

export class CreateExamSubmissionDto {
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
