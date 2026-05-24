import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkRecord } from './work-record.entity';
import { WorkType } from '../work-types/work-type.entity';
import { WorkRecordsService } from './work-records.service';
import { WorkRecordsController } from './work-records.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WorkRecord, WorkType])],
  providers: [WorkRecordsService],
  controllers: [WorkRecordsController],
  exports: [WorkRecordsService],
})
export class WorkRecordsModule {}
