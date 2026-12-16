import { Test, TestingModule } from '@nestjs/testing';
import { Employee } from './employee.service.js';

describe('EmployeeService', () => {
  let service: Employee;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Employee],
    }).compile();

    service = module.get<Employee>(Employee);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
