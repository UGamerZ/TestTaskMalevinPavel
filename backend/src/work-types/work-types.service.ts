import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkType } from './work-type.entity';

@Injectable()
export class WorkTypesService implements OnModuleInit {
  constructor(
    @InjectRepository(WorkType)
    private repo: Repository<WorkType>,
  ) {}

  async onModuleInit() {
    const count = await this.repo.count();
    if (count === 0) {
      await this.repo.save([
        { name: 'Кладка перегородок', unit: 'м³' },
        { name: 'Монтаж опалубки', unit: 'м²' },
        { name: 'Вязка арматуры', unit: 'т' },
        { name: 'Заливка бетона', unit: 'м³' },
        { name: 'Штукатурка стен', unit: 'м²' },
      ]);
    }
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }
}
