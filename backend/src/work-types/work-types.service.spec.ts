import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkTypesService } from './work-types.service';
import { WorkType } from './work-type.entity';
import { Repository } from 'typeorm';

describe('WorkTypesService', () => {
  let service: WorkTypesService;
  let repo: Repository<WorkType>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkTypesService,
        {
          provide: getRepositoryToken(WorkType),
          useValue: {
            count: jest.fn().mockResolvedValue(0),
            save: jest.fn().mockResolvedValue([]),
            find: jest.fn().mockResolvedValue([{ id: 1, name: 'Test' }]),
            findOneBy: jest.fn().mockResolvedValue({ id: 1, name: 'Test' }),
          },
        },
      ],
    }).compile();

    service = module.get<WorkTypesService>(WorkTypesService);
    repo = module.get<Repository<WorkType>>(getRepositoryToken(WorkType));
  });

  it('should seed data on init if empty', async () => {
    await service.onModuleInit();
    expect(repo.count).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();
  });

  it('should NOT seed data if already exists', async () => {
    jest.spyOn(repo, 'count').mockResolvedValue(5);
    await service.onModuleInit();
    expect(repo.save).not.toHaveBeenCalled();
  });

  it('should return all work types', async () => {
    const result = await service.findAll();
    expect(result).toHaveLength(1);
    expect(repo.find).toHaveBeenCalled();
  });

  it('should find one by id', async () => {
    const result = await service.findOne(1);
    expect(result).toBeDefined();
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });
});
