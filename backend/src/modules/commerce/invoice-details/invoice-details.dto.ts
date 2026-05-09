import { IsInt, IsString, IsNumber, Min } from 'class-validator';

export class CreateinvoicesDetailDto {
  @IsInt({ message: 'invoices_id phải là số nguyên' })
  invoices_id: number;

  @IsString({ message: 'item_type phải là chuỗi' })
  item_type: string;

  @IsInt({ message: 'item_id phải là số nguyên' })
  item_id: number;

  @IsNumber({}, { message: 'amount phải là số' })
  @Min(0, { message: 'amount phải >= 0' })
  amount: number;

  @IsString({ message: 'status phải là chuỗi' })
  status: string;


  @IsInt({ message: 'id phải là số nguyên' })
  id: number

  @IsInt({ message: 'invoice_id phải là số nguyên' })
  invoice_id: number
}

export class UpdateinvoicesDetailDto {
  @IsString({ message: 'status phải là chuỗi' })
  status?: string;
}
