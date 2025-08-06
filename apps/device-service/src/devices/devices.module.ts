import { Module } from '@nestjs/common';
import { DeviceResolver } from './resolvers/device.resolver';
import { DeviceRepositoryModule } from './infrastructure/repositories/device.repository.module';
import { DatabaseModule } from '../common/database/database.module';
import { GetUserDevicesQueryHandler } from './application/queries/get-user-devices.query';
import { GetDeviceDetailQueryHandler } from './application/queries/get-device-detail.query';
import { RegisterDeviceCommandHandler } from './application/commands/register-device.command';
import { DefaultDeviceRegistrationPolicy } from './domain/device-registration.policy';
import { DeviceManagementService } from './domain/services/device-management.service';
import { DeviceAnalyticsService } from './domain/services/device-analytics.service';

@Module({
  imports: [DatabaseModule, DeviceRepositoryModule],
  providers: [
    DeviceResolver,
    GetUserDevicesQueryHandler,
    GetDeviceDetailQueryHandler,
    RegisterDeviceCommandHandler,
    DeviceManagementService,
    DeviceAnalyticsService,
    {
      provide: 'DeviceRegistrationPolicy',
      useFactory: () => new DefaultDeviceRegistrationPolicy(5),
    },
  ],
  exports: [
    GetUserDevicesQueryHandler,
    GetDeviceDetailQueryHandler,
    RegisterDeviceCommandHandler,
    DeviceManagementService,
  ],
})
export class DevicesModule {}