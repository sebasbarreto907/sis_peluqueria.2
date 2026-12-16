import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServicesController } from './employee_services.controller.js';
import { EmployeeServicesService } from './employee_services.service.js';

describe('EmployeeServicesController', () => {
  let controller: EmployeeServicesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeeServicesController],
      providers: [EmployeeServicesService],
    }).compile();

    controller = module.get<EmployeeServicesController>(EmployeeServicesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
