import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkRecordsService } from './work-records.service';
import { WorkRecord } from './work-record.entity';
import { WorkType } from '../work-types/work-type.entity';
import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';

describe('WorkRecordsService', () => {
  let service: WorkRecordsService;
  let recordRepo: Repository<WorkRecord>;
  let typeRepo: Repository<WorkType>;

  const mockWorkType = { id: 1, name: 'Test Work', unit: 'm' };
  const mockWorkRecord = {
    id: 1,
    date: '2023-01-01',
    volume: 10,
    executorFullName: 'John Doe',
    workType: mockWorkType,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkRecordsService,
        {
          provide: getRepositoryToken(WorkRecord),
          useValue: {
            find: jest.fn().mockResolvedValue([mockWorkRecord]),
            findOne: jest.fn().mockResolvedValue(mockWorkRecord),
            create: jest.fn().mockReturnValue(mockWorkRecord),
            save: jest.fn().mockResolvedValue(mockWorkRecord),
            remove: jest.fn().mockResolvedValue(mockWorkRecord),
          },
        },
        {
          provide: getRepositoryToken(WorkType),
          useValue: {
            findOne: jest.fn().mockResolvedValue(mockWorkType),
          },
        },
      ],
    }).compile();

    service = module.get<WorkRecordsService>(WorkRecordsService);
    recordRepo = module.get<Repository<WorkRecord>>(getRepositoryToken(WorkRecord));
    typeRepo = module.get<Repository<WorkType>>(getRepositoryToken(WorkType));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all records sorted by date', async () => {
      const result = await service.findAll('ASC');
      expect(result).toEqual([mockWorkRecord]);
      expect(recordRepo.find).toHaveBeenCalledWith({
        order: { date: 'ASC' },
        relations: ['workType'],
      });
    });
  });

  describe('create', () => {
    it('should successfully create a record', async () => {
      const dto = {
        date: '2023-01-01',
        workTypeId: 1,
        volume: 10,
        executorFullName: 'John Doe',
      };

      const result = await service.create(dto);
      expect(result).toEqual(mockWorkRecord);
      expect(typeRepo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw NotFoundException if work type does not exist', async () => {
      jest.spyOn(typeRepo, 'findOne').mockResolvedValue(null);
      await expect(service.create({ workTypeId: 99 } as any)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should successfully update a record and handle workTypeId mapping correctly', async () => {
      const dto = { volume: 20, workTypeId: 1 };
      
      const result = await service.update(1, dto);
      
      expect(result).toEqual(mockWorkRecord);
      expect(recordRepo.save).toHaveBeenCalled();
    });

    it('should update a record without workTypeId and preserve existing workType', async () => {
      const dto = { volume: 20 } as any;
      const result = await service.update(1, dto);

      expect(result).toEqual(mockWorkRecord);
      expect(typeRepo.findOne).not.toHaveBeenCalled();
      expect(recordRepo.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException if workTypeId is invalid during update', async () => {
      jest.spyOn(typeRepo, 'findOne').mockResolvedValueOnce(null);
      await expect(service.update(1, { workTypeId: 99 } as any)).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should call remove on the repository', async () => {
      await service.remove(1);
      expect(recordRepo.remove).toHaveBeenCalled();
    });

    it('should throw NotFoundException when removing a missing record', async () => {
      jest.spyOn(recordRepo, 'findOne').mockResolvedValue(null);
      await expect(service.remove(99)).rejects.toThrow(NotFoundException);
    });
  });
});
