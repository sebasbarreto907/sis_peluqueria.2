import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServicesService } from './employee_services.service.js';

describe('EmployeeServicesService', () => {
  let service: EmployeeServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeeServicesService],
    }).compile();

    service = module.get<EmployeeServicesService>(EmployeeServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
