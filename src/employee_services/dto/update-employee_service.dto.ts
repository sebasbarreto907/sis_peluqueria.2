import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeServiceDto } from './create-employee_service.dto.js';

export class UpdateEmployeeServiceDto extends PartialType(CreateEmployeeServiceDto) {}
