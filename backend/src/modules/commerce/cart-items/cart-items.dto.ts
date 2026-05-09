import { IsInt, IsString } from 'class-validator';

export class CreatecartsItemDto {
  @IsInt({ message: 'carts_id phải là số nguyên' })
  carts_id: number;

  @IsString({ message: 'item_type phải là chuỗi' })
  item_type: string;

  @IsInt({ message: 'item_id phải là số nguyên' })
  item_id: number;
  id: number;
  cart_id: number;
  added_at: Date;
}
