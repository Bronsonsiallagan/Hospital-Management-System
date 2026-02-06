import { IsString } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  name: string;

  @IsString()
  specialization: string;

  @IsString()
  practiceHours: string;
}

export class UpdateDoctorDto {
  @IsString()
  name?: string;

  @IsString()
  specialization?: string;

  @IsString()
  practiceHours?: string;
}

export class DoctorResponseDto {
  id: string;
  name: string;
  specialization: string;
  practiceHours: string;
  createdAt: Date;
  updatedAt: Date;
}
