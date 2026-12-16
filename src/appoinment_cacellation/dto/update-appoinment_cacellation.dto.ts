import { PartialType } from '@nestjs/mapped-types';
import { CreateAppoinmentCacellationDto } from './create-appoinment_cacellation.dto.js';

export class UpdateAppoinmentCacellationDto extends PartialType(CreateAppoinmentCacellationDto) {}
