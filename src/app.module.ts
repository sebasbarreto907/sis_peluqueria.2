import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { EmployeeServicesModule } from './employee_services/employee_services.module.js';
import { ServicesModule } from './services/services.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { EmployesModule } from './employes/employes.module.js';
import { RolesModule } from './roles/roles.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { AppoinmentCacellationModule } from './appoinment_cacellation/appoinment_cacellation.module.js';
import { PaymentsModule } from './payments/payments.module.js';

@Module({
  imports: [UsersModule, EmployesModule, ServicesModule, EmployeeServicesModule, RolesModule, AppointmentsModule, AppoinmentCacellationModule, PaymentsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
