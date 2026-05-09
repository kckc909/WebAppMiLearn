import { IsString, IsInt, IsBoolean, IsOptional, IsEnum, IsObject, IsArray, IsNumber, Min, Max } from 'class-validator';

export enum LessonType {
  THEORY = 'THEORY',
  PRACTICE = 'PRACTICE',
  EXAM = 'EXAM',
  NORMAL = 'NORMAL', // Deprecated
}

export class CreateLessonDto {
  @IsInt()
  section_id: number;

  @IsString()
  title: string;

  @IsInt()
  @IsOptional()
  order_index?: number;

  @IsEnum(LessonType)
  @IsOptional()
  lesson_type?: LessonType;

  @IsString()
  @IsOptional()
  layout_preset?: string;

  @IsObject()
  @IsOptional()
  blocks?: any;

  @IsObject()
  @IsOptional()
  lesson_config?: any;

  @IsBoolean()
  @IsOptional()
  allow_preview?: boolean;
}

export class UpdateLessonDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsInt()
  @IsOptional()
  order_index?: number;

  @IsEnum(LessonType)
  @IsOptional()
  lesson_type?: LessonType;

  @IsString()
  @IsOptional()
  layout_preset?: string;

  @IsObject()
  @IsOptional()
  blocks?: any;

  @IsObject()
  @IsOptional()
  lesson_config?: any;

  @IsBoolean()
  @IsOptional()
  allow_preview?: boolean;
}

// Practice Submission DTOs
export class SubmitPracticeDto {
  @IsInt()
  lesson_id: number;

  @IsInt()
  user_id: number;

  @IsString()
  code: string;

  @IsString()
  language: string;
}

export class PracticeTestResult {
  testId: number;
  passed: boolean;
  input: any;
  expectedOutput: any;
  actualOutput: any;
  executionTime?: number;
  error?: string;
}

// Exam Attempt DTOs
export class SubmitExamDto {
  @IsInt()
  lesson_id: number;

  @IsInt()
  user_id: number;

  @IsObject()
  answers: Record<number, any>; // questionId -> answer

  @IsInt()
  @IsOptional()
  time_spent?: number; // seconds
}

export class ExamQuestionDto {
  @IsInt()
  id: number;

  @IsString()
  type: string; // 'multiple_choice' | 'true_false' | 'fill_blank' | 'code' | 'short_answer'

  @IsString()
  questions: string;

  @IsNumber()
  @Min(0)
  points: number;

  @IsString()
  @IsOptional()
  explanation?: string;

  @IsObject()
  config: any; // Type-specific config
}

export class ExamResultDto {
  score: number;
  passed: boolean;
  earnedPoints: number;
  totalPoints: number;
  correctAnswers: number;
  totalQuestions: number;
  results: Array<{
    questionId: number;
    userAnswer: any;
    isCorrect: boolean;
    pointsEarned: number;
    pointsPossible: number;
  }>;
}

// Lesson Config DTOs
export class TheoryLessonConfig {
  @IsBoolean()
  @IsOptional()
  enable_try_run?: boolean;

  @IsString()
  @IsOptional()
  try_run_language?: string;

  @IsString()
  @IsOptional()
  try_run_starter_code?: string;
}

export class PracticeLessonConfig {
  @IsString()
  language: string;

  @IsString()
  starter_code: string;

  @IsArray()
  test_cases: Array<{
    id: number;
    input: any;
    expected_output: any;
    is_visible: boolean;
    points: number;
  }>;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  minimum_score?: number;

  @IsBoolean()
  @IsOptional()
  allow_retry?: boolean;

  @IsBoolean()
  @IsOptional()
  show_solution?: boolean;

  @IsString()
  @IsOptional()
  solution_code?: string;
}

export class ExamLessonConfig {
  @IsArray()
  questions: ExamQuestionDto[];

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  minimum_score?: number;

  @IsInt()
  @IsOptional()
  time_limit?: number; // minutes

  @IsBoolean()
  @IsOptional()
  allow_retry?: boolean;

  @IsInt()
  @IsOptional()
  max_attempts?: number;

  @IsBoolean()
  @IsOptional()
  show_results_immediately?: boolean;

  @IsBoolean()
  @IsOptional()
  show_correct_answers?: boolean;
}
