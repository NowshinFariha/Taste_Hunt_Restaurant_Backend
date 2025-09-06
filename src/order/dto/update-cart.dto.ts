import { IsInt, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateCartDto {
  @IsInt()
  @IsNotEmpty()
  menuItemId: number;

  @IsInt()
  @IsOptional()
  menuId?: number; 

  @IsInt()
  @IsNotEmpty()
  quantity: number; 
}