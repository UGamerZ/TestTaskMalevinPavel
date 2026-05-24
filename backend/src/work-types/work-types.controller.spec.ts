import { Test, TestingModule } from '@nestjs/testing';
import { WorkTypesController } from './work-types.controller';
import { WorkTypesService } from './work-types.service';

describe('WorkTypesController', () => {
  let controller: WorkTypesController;
  const mockService = {
    findAll: jest.fn().mockResolvedValue([{ id: 1, name: 'Test', unit: 'm²' }]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkTypesController],
      providers: [{ provide: WorkTypesService, useValue: mockService }],
    }).compile();

    controller = module.get<WorkTypesController>(WorkTypesController);
  });

  it('should return all work types', async () => {
    const result = await controller.findAll();
    expect(result).toEqual([{ id: 1, name: 'Test', unit: 'm²' }]);
    expect(mockService.findAll).toHaveBeenCalled();
  });
});