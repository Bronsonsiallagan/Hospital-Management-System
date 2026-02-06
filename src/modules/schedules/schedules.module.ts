import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Schedule } from './schedule.entity';
import { Doctor } from '../doctors/doctor.entity';
import { SchedulesService } from './schedules.service';
import { SchedulesController } from './schedules.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Schedule, Doctor])],
    providers: [SchedulesService],
    controllers: [SchedulesController],
    exports: [SchedulesService],
})
export class SchedulesModule { }
