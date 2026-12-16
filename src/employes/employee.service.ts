import { Injectable } from '@nestjs/common';
import { CreateEmployeDto } from './dto/create-employe.dto.js';
import { UpdateEmployeDto } from './dto/update-employe.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class Employee {
  constructor(private readonly prisma: PrismaService) {}

  create(createEmployeeDto: CreateEmployeDto) {
    return this.prisma.employee.create({ data: { ...createEmployeeDto } });
  }

  findAll() {
    return this.prisma.employee.findMany();
  }

  findOne(id: string) {
    return this.prisma.employee.findUnique({ where: { id } });
  }

  update(id: string, updateEmployeDto: UpdateEmployeDto) {
    return this.prisma.employee.update({ where: { id }, data: { ...updateEmployeDto } });
  }

  remove(id: string) {
    return this.prisma.employee.delete({ where: { id } });
  }
}
