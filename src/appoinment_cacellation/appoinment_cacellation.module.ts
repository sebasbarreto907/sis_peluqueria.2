import { Module } from '@nestjs/common';
import { AppoinmentCacellationService } from './appoinment_cacellation.service.js';
import { AppoinmentCacellationController } from './appoinment_cacellation.controller.js';

@Module({
  controllers: [AppoinmentCacellationController],
  providers: [AppoinmentCacellationService],
})
export class AppoinmentCacellationModule {}
