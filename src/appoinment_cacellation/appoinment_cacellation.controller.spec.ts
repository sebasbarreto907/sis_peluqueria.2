import { Test, TestingModule } from '@nestjs/testing';
import { AppoinmentCacellationController } from './appoinment_cacellation.controller.js';
import { AppoinmentCacellationService } from './appoinment_cacellation.service.js';

describe('AppoinmentCacellationController', () => {
  let controller: AppoinmentCacellationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppoinmentCacellationController],
      providers: [AppoinmentCacellationService],
    }).compile();

    controller = module.get<AppoinmentCacellationController>(AppoinmentCacellationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
