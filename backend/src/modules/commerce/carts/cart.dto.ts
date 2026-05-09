import { IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class AddToCartDto {
  @IsInt({ message: 'User ID phải là số nguyên' })
  @IsNotEmpty({ message: 'User ID không được để trống' })
  user_id!: number;

  @IsString({ message: 'Loại item phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Loại item không được để trống' })
  @MaxLength(50, { message: 'Loại item không được vượt quá 50 ký tự' })
  item_type!: string;

  @IsInt({ message: 'Item ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Item ID không được để trống' })
  item_id!: number;
}

export class RemoveFromCartDto {
  @IsInt({ message: 'Cart Item ID phải là số nguyên' })
  @IsNotEmpty({ message: 'Cart Item ID không được để trống' })
  cart_item_id!: number;
}
