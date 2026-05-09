import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Ðinh daïng email không hoïp leä' })
  @IsNotEmpty({ message: 'Email không duôïc ðöö troáng' })
  email!: string;

  @IsString({ message: 'Tên tài khoàn phaûi laø chuôõi ký töï' })
  @IsNotEmpty({ message: 'Tên tài khoàn không duôïc ðöö troáng' })
  username!: string;

  @IsString({ message: 'Mät khâúu phaûi laø chuôõi ký töï' })
  @IsNotEmpty({ message: 'Mät khâúu không duôïc ðöö troáng' })
  @MinLength(6, { message: 'Mät khâúu phaûi coù ít nhâét 6 ký töï' })
  password!: string;

  @IsString({ message: 'Hoø và tên phaûi laø chuôõi ký töï' })
  @IsNotEmpty({ message: 'Hoø và tên không duôïc ðöö troáng' })
  full_name!: string;
}

export class LoginDto {
  @IsString({ message: 'Tài khoản phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Tài khoản không được để trống' })
  username!: string; // Có thể là email hoặc username

  @IsString({ message: 'Mật khẩu phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Mật khẩu không được để trống' })
  password!: string;
}
