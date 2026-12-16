import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeServiceDto } from './dto/create-employee_service.dto.js';
import { UpdateEmployeeServiceDto } from './dto/update-employee_service.dto.js';

@Injectable()
export class EmployeeServicesService {
  create(createEmployeeServiceDto: CreateEmployeeServiceDto) {
    return 'This action adds a new employeeService';
  }
    constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return `This action returns all employeeServices`;
  }

  findOne(id: number) {
    return `This action returns a #${id} employeeService`;
  }

  update(id: number, updateEmployeeServiceDto: UpdateEmployeeServiceDto) {
    return `This action updates a #${id} employeeService`;
  }

  remove(id: number) {
    return `This action removes a #${id} employeeService`;
  }
}
