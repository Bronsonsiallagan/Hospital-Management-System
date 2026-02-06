import { IsString, IsUUID } from 'class-validator';

export class CreateScheduleDto {
  @IsUUID()
  doctorId: string;

  @IsString()
  day: string;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsString()
  room: string;
}

export class UpdateScheduleDto {
  @IsString()
  day?: string;

  @IsString()
  startTime?: string;

  @IsString()
  endTime?: string;

  @IsString()
  room?: string;
}

export class ScheduleResponseDto {
  id: string;
  doctorId: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  createdAt: Date;
  updatedAt: Date;
}
