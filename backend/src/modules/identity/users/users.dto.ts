import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Định dạng email không hợp lệ' })
  @IsNotEmpty({ message: 'Email không được để trống' })
  email!: string;

  @IsString({ message: 'Mật khẩu phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Mật khẩu không được để trống' })
  @MinLength(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' })
  password!: string;

  @IsString({ message: 'Họ và tên phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Họ và tên không được để trống' })
  full_name!: string;

  @IsString({ message: 'Tên đăng nhập phòng phải là chuỗi ký tự' })
  @IsOptional()
  username?: string;
}

export class UpdateUserDto {
  @IsEmail({}, { message: 'Định dạng email không hợp lệ' })
  @IsOptional()
  email?: string;

  @IsString({ message: 'Mật khẩu phải là chuỗi ký tự' })
  @MinLength(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' })
  @IsOptional()
  password?: string;

  @IsString({ message: 'Họ và tên phải là chuỗi ký tự' })
  @IsOptional()
  full_name?: string;

  @IsString({ message: 'Tên đăng nhập phải là chuỗi ký tự' })
  @IsOptional()
  username?: string;

  @IsOptional()
  avatar_url?: string;
}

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
