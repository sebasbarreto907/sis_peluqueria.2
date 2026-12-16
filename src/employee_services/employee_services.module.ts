import { Module } from '@nestjs/common';
import { EmployeeServicesService } from './employee_services.service.js';
import { EmployeeServicesController } from './employee_services.controller.js';

@Module({
  controllers: [EmployeeServicesController],
  providers: [EmployeeServicesService],
})
export class EmployeeServicesModule {}
