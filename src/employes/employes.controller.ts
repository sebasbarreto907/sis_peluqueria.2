import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Employee } from './employee.service.js';
import { CreateEmployeDto } from './dto/create-employe.dto.js';
import { UpdateEmployeDto } from './dto/update-employe.dto.js';

@Controller('employes')
export class EmployesController {
  constructor(private readonly employesService: Employee) {}

  @Post()
  create(@Body() createEmployeeDto: CreateEmployeDto) {
    return this.employesService.create(createEmployeeDto);
  }

  @Get()
  findAll() {
    return this.employesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEmployeDto: UpdateEmployeDto) {
    return this.employesService.update(id, updateEmployeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employesService.remove(id);
  }
}
