import { Injectable } from '@nestjs/common';
import { CreateAppoinmentCacellationDto } from './dto/create-appoinment_cacellation.dto.js';
import { UpdateAppoinmentCacellationDto } from './dto/update-appoinment_cacellation.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AppoinmentCacellationService {
  create(createAppoinmentCacellationDto: CreateAppoinmentCacellationDto) {
    return 'This action adds a new appoinmentCacellation';
  }
    constructor(private readonly prisma: PrismaService) {}
  findAll() {
    return `This action returns all appoinmentCacellation`;
  }

  findOne(id: number) {
    return `This action returns a #${id} appoinmentCacellation`;
  }

  update(id: number, updateAppoinmentCacellationDto: UpdateAppoinmentCacellationDto) {
    return `This action updates a #${id} appoinmentCacellation`;
  }

  remove(id: number) {
    return `This action removes a #${id} appoinmentCacellation`;
  }
}
