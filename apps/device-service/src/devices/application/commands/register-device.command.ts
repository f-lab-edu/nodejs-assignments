import { Injectable } from '@nestjs/common';
import { DeviceId } from '../../domain/entities/device.aggregate';
import { DeviceManagementService } from '../../domain/services/device-management.service';

export interface RegisterDeviceCommand {
  userId: string;
  deviceIdentifier: string;
  deviceName: string;
  deviceType?: string;
}

@Injectable()
export class RegisterDeviceCommandHandler {
  constructor(
    private readonly deviceManagementService: DeviceManagementService,
  ) {}
  
  async execute(command: RegisterDeviceCommand): Promise<DeviceId> {
    return this.deviceManagementService.registerNewDevice(
      command.userId,
      command.deviceIdentifier,
      command.deviceName,
      command.deviceType,
    );
  }
}