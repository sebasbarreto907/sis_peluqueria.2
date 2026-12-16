import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AppoinmentCacellationService } from './appoinment_cacellation.service.js';
import { CreateAppoinmentCacellationDto } from './dto/create-appoinment_cacellation.dto.js';
import { UpdateAppoinmentCacellationDto } from './dto/update-appoinment_cacellation.dto.js';

@Controller('appoinment-cacellation')
export class AppoinmentCacellationController {
  constructor(private readonly appoinmentCacellationService: AppoinmentCacellationService) {}

  @Post()
  create(@Body() createAppoinmentCacellationDto: CreateAppoinmentCacellationDto) {
    return this.appoinmentCacellationService.create(createAppoinmentCacellationDto);
  }

  @Get()
  findAll() {
    return this.appoinmentCacellationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appoinmentCacellationService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAppoinmentCacellationDto: UpdateAppoinmentCacellationDto) {
    return this.appoinmentCacellationService.update(+id, updateAppoinmentCacellationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appoinmentCacellationService.remove(+id);
  }
}
