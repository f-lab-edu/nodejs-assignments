import { Injectable, Inject } from '@nestjs/common';
import { Device, DeviceId, UserId, DeviceIdentifier } from '../entities/device.aggregate';
import { IDeviceRepository } from '../repositories/device.repository.interface';
import { DeviceRegistrationPolicy } from '../device-registration.policy';
import { 
  DuplicateDeviceError, 
  DeviceLimitExceededError 
} from '@app/common/exceptions/device-exceptions';
import { randomUUID } from 'crypto';

@Injectable()
export class DeviceManagementService {
  constructor(
    @Inject('IDeviceRepository')
    private readonly deviceRepository: IDeviceRepository,
    @Inject('DeviceRegistrationPolicy')
    private readonly registrationPolicy: DeviceRegistrationPolicy,
  ) {}

  async registerNewDevice(
    userId: UserId,
    deviceIdentifier: DeviceIdentifier,
    deviceName: string,
    deviceType?: string,
  ): Promise<DeviceId> {
    const existingDeviceWithSameIdentifier = await this.deviceRepository.findByDeviceId(
      deviceIdentifier
    );
    const allDevicesOwnedByUser = await this.deviceRepository.findByUserId(userId);

    const registrationValidation = this.registrationPolicy.checkIfUserCanRegisterNewDevice(
      userId,
      deviceIdentifier,
      allDevicesOwnedByUser,
      existingDeviceWithSameIdentifier,
    );

    if (!registrationValidation.isRegistrationAllowed) {
      const reason = registrationValidation.rejectionReasonIfNotAllowed!;
      
      if (existingDeviceWithSameIdentifier) {
        throw new DuplicateDeviceError(deviceIdentifier);
      } else {
        throw new DeviceLimitExceededError(userId, allDevicesOwnedByUser.length, 5);
      }
    }

    const newDevice = Device.registerNewDevice(
      randomUUID(),
      userId,
      deviceIdentifier,
      deviceName,
      deviceType || null,
    );

    await this.deviceRepository.save(newDevice);

    return newDevice.primaryId;
  }

  async findDeviceByPrimaryId(deviceId: DeviceId): Promise<Device | null> {
    return this.deviceRepository.findById(deviceId);
  }

  async findDeviceByUniqueIdentifier(deviceIdentifier: DeviceIdentifier): Promise<Device | null> {
    return this.deviceRepository.findByDeviceId(deviceIdentifier);
  }

  async findAllDevicesOwnedByUser(userId: UserId): Promise<Device[]> {
    return this.deviceRepository.findByUserId(userId);
  }

  async removeDevice(deviceId: DeviceId): Promise<void> {
    await this.deviceRepository.delete(deviceId);
  }
}