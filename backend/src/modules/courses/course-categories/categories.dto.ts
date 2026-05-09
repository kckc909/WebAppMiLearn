import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @IsString({ message: 'Tên danh mục phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Tên danh mục không được để trống' })
  @MaxLength(255, { message: 'Tên danh mục không được vượt quá 255 ký tự' })
  name!: string;

  @IsString({ message: 'Slug phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Slug không được để trống' })
  @MaxLength(255, { message: 'Slug không được vượt quá 255 ký tự' })
  slug!: string;

  @IsString({ message: 'Icon phải là chuỗi ký tự' })
  @IsOptional()
  @MaxLength(255, { message: 'Icon không được vượt quá 255 ký tự' })
  icon?: string;

  @IsString({ message: 'Mô tả phải là chuỗi ký tự' })
  @IsOptional()
  description?: string;

  @IsInt({ message: 'Parent ID phải là số nguyên' })
  @IsOptional()
  parent_id?: number;

  @IsBoolean({ message: 'Trạng thái phải là boolean' })
  @IsOptional()
  is_active?: boolean;
}

export class UpdateCategoryDto {
  @IsString({ message: 'Tên danh mục phải là chuỗi ký tự' })
  @IsOptional()
  @MaxLength(255, { message: 'Tên danh mục không được vượt quá 255 ký tự' })
  name?: string;

  @IsString({ message: 'Slug phải là chuỗi ký tự' })
  @IsOptional()
  @MaxLength(255, { message: 'Slug không được vượt quá 255 ký tự' })
  slug?: string;

  @IsString({ message: 'Icon phải là chuỗi ký tự' })
  @IsOptional()
  @MaxLength(255, { message: 'Icon không được vượt quá 255 ký tự' })
  icon?: string;

  @IsString({ message: 'Mô tả phải là chuỗi ký tự' })
  @IsOptional()
  description?: string;

  @IsInt({ message: 'Parent ID phải là số nguyên' })
  @IsOptional()
  parent_id?: number;

  @IsBoolean({ message: 'Trạng thái phải là boolean' })
  @IsOptional()
  is_active?: boolean;
}
