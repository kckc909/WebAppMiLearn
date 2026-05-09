import { IsString, IsOptional } from 'class-validator';

export class CreateUserProfileDto {
  @IsString({ message: 'bio phải là chuỗi' })
  @IsOptional()
  bio?: string;

  @IsString({ message: 'phone phải là chuỗi' })
  @IsOptional()
  phone?: string;

  @IsString({ message: 'address phải là chuỗi' })
  @IsOptional()
  address?: string;

  @IsString({ message: 'city phải là chuỗi' })
  @IsOptional()
  city?: string;

  @IsString({ message: 'country phải là chuỗi' })
  @IsOptional()
  country?: string;

  @IsString({ message: 'website phải là chuỗi' })
  @IsOptional()
  website?: string;

  @IsString({ message: 'linkedin_url phải là chuỗi' })
  @IsOptional()
  linkedin_url?: string;

  @IsString({ message: 'github_url phải là chuỗi' })
  @IsOptional()
  github_url?: string;
}

export class UpdateUserProfileDto {
  @IsString({ message: 'bio phải là chuỗi' })
  @IsOptional()
  bio?: string;

  @IsString({ message: 'phone phải là chuỗi' })
  @IsOptional()
  phone?: string;

  @IsString({ message: 'address phải là chuỗi' })
  @IsOptional()
  address?: string;

  @IsString({ message: 'city phải là chuỗi' })
  @IsOptional()
  city?: string;

  @IsString({ message: 'country phải là chuỗi' })
  @IsOptional()
  country?: string;

  @IsString({ message: 'website phải là chuỗi' })
  @IsOptional()
  website?: string;

  @IsString({ message: 'linkedin_url phải là chuỗi' })
  @IsOptional()
  linkedin_url?: string;

  @IsString({ message: 'github_url phải là chuỗi' })
  @IsOptional()
  github_url?: string;
}
