import { Test, TestingModule } from '@nestjs/testing';
import { WorkRecordsController } from './work-records.controller';
import { WorkRecordsService } from './work-records.service';

describe('WorkRecordsController', () => {
  let controller: WorkRecordsController;
  const mockService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1, date: '2023-01-01' }),
    create: jest.fn().mockResolvedValue({ id: 1 }),
    update: jest.fn().mockResolvedValue({ id: 1 }),
    remove: jest.fn().mockResolvedValue({ id: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkRecordsController],
      providers: [{ provide: WorkRecordsService, useValue: mockService }],
    }).compile();

    controller = module.get<WorkRecordsController>(WorkRecordsController);
  });

  it('should call findAll on service with default sort order', async () => {
    await controller.findAll();
    expect(mockService.findAll).toHaveBeenCalledWith('DESC');
  });

  it('should call findOne on service with numeric id', async () => {
    await controller.findOne('1');
    expect(mockService.findOne).toHaveBeenCalledWith(1);
  });

  it('should call create on service with payload', async () => {
    const payload = { workTypeId: 1, date: '2023-01-01', volume: 10, executorFullName: 'John' };
    await controller.create(payload as any);
    expect(mockService.create).toHaveBeenCalledWith(payload);
  });

  it('should call update on service with numeric id', async () => {
    const payload = { volume: 20 };
    await controller.update('1', payload as any);
    expect(mockService.update).toHaveBeenCalledWith(1, payload);
  });

  it('should call remove on service with numeric id', async () => {
    await controller.remove('1');
    expect(mockService.remove).toHaveBeenCalledWith(1);
  });
});