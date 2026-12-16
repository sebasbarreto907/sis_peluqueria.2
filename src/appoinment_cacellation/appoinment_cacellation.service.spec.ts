import { Test, TestingModule } from '@nestjs/testing';
import { AppoinmentCacellationService } from './appoinment_cacellation.service.js';

describe('AppoinmentCacellationService', () => {
  let service: AppoinmentCacellationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppoinmentCacellationService],
    }).compile();

    service = module.get<AppoinmentCacellationService>(AppoinmentCacellationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
