import { Module } from '@nestjs/common';
import { Employee } from './employee.service.js';
import { EmployesController } from './employes.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [EmployesController],
  providers: [Employee, PrismaService],
})
export class EmployesModule {}
