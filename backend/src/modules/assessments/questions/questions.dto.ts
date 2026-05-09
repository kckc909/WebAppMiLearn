import { IsInt, IsString, IsObject, IsOptional } from 'class-validator';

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
