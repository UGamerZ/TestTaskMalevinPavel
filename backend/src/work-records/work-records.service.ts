import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkRecord } from './work-record.entity';
import { CreateWorkRecordDto, UpdateWorkRecordDto } from './work-record.dto';
import { WorkType } from '../work-types/work-type.entity';

@Injectable()
export class WorkRecordsService {
  constructor(
    @InjectRepository(WorkRecord)
    private recordRepo: Repository<WorkRecord>,
    @InjectRepository(WorkType)
    private typeRepo: Repository<WorkType>,
  ) {}

  async findAll(sortOrder: 'ASC' | 'DESC' = 'DESC') {
    return this.recordRepo.find({
      order: { date: sortOrder },
      relations: { workType: true },
    });
  }

  async findOne(id: number) {
    const record = await this.recordRepo.findOne({ where: { id }, relations: { workType: true } });
    if (!record) throw new NotFoundException('Record not found');
    return record;
  }

  async create(dto: CreateWorkRecordDto) {
    const workType = await this.typeRepo.findOne({ where: { id: dto.workTypeId } });
    if (!workType) throw new NotFoundException('Work Type not found');

    const record = this.recordRepo.create({
      ...dto,
      workType,
    });
    return this.recordRepo.save(record);
  }

  async update(id: number, dto: UpdateWorkRecordDto) {
    const record = await this.findOne(id);
    
    if (dto.workTypeId) {
      const workType = await this.typeRepo.findOne({ where: { id: dto.workTypeId } });
      if (!workType) throw new NotFoundException('Work Type not found');
      record.workType = workType;
    }

    const { workTypeId, ...updateData } = dto;
    Object.assign(record, updateData);
    return this.recordRepo.save(record);
  }

  async remove(id: number) {
    const record = await this.findOne(id);
    return this.recordRepo.remove(record);
  }
}
