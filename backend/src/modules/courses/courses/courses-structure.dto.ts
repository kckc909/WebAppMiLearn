import { IsArray, IsObject, IsString, IsOptional, IsInt, IsBoolean } from 'class-validator';

export class LessonDataDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  section_id?: string;

  @IsInt()
  @IsOptional()
  order_index?: number;

  @IsString()
  @IsOptional()
  lesson_type?: string;

  @IsString()
  @IsOptional()
  layout_preset?: string;

  @IsArray()
  @IsOptional()
  blocks?: any[];

  @IsObject()
  @IsOptional()
  metadata?: any;

  @IsBoolean()
  @IsOptional()
  allow_preview?: boolean;
}

export class SectionDataDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsInt()
  @IsOptional()
  order_index?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsOptional()
  lessons?: LessonDataDto[];
}

export class SyncCourseStructureDto {
  @IsArray()
  sections: SectionDataDto[];

  @IsOptional()
  @IsObject()
  course_updates?: any;
}
