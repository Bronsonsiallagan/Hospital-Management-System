import { IsString, IsNumber } from 'class-validator';

export class CreateMedicationDto {
  @IsString()
  name: string;

  @IsString()
  type: string;

  @IsNumber()
  stock: number;

  @IsNumber()
  price: number;
}

export class UpdateMedicationDto {
  @IsString()
  name?: string;

  @IsString()
  type?: string;

  @IsNumber()
  stock?: number;

  @IsNumber()
  price?: number;
}

export class UpdateStockDto {
  @IsNumber()
  quantity: number;
}

export class MedicationResponseDto {
  id: string;
  name: string;
  type: string;
  stock: number;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}
