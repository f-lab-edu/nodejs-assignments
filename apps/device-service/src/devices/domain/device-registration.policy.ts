import { Device, UserId, DeviceIdentifier } from './entities/device.aggregate';

export interface DeviceRegistrationValidationResult {
  readonly isRegistrationAllowed: boolean;
  readonly rejectionReasonIfNotAllowed?: string;
}

export interface DeviceRegistrationPolicy {
  checkIfUserCanRegisterNewDevice(
    requestingUserId: UserId,
    newDeviceUniqueIdentifier: DeviceIdentifier,
    allExistingDevicesOwnedByUser: Device[],
    existingDeviceWithSameUniqueIdentifier: Device | null,
  ): DeviceRegistrationValidationResult;
}

export class DefaultDeviceRegistrationPolicy implements DeviceRegistrationPolicy {
  constructor(
    private readonly maximumActiveDevicesAllowedPerUser: number,
    private readonly deviceActivityThresholdInDays: number = 30,
  ) {}

  checkIfUserCanRegisterNewDevice(
    requestingUserId: UserId,
    newDeviceUniqueIdentifier: DeviceIdentifier,
    allExistingDevicesOwnedByUser: Device[],
    existingDeviceWithSameUniqueIdentifier: Device | null,
  ): DeviceRegistrationValidationResult {
    const isDuplicateDeviceIdentifier = existingDeviceWithSameUniqueIdentifier !== null;
    if (isDuplicateDeviceIdentifier) {
      return {
        isRegistrationAllowed: false,
        rejectionReasonIfNotAllowed: `Device identifier ${newDeviceUniqueIdentifier} is already registered`,
      };
    }

    const currentlyActiveDevicesCount = this.countDevicesActiveWithinThreshold(
      allExistingDevicesOwnedByUser
    );

    const hasReachedDeviceLimit = currentlyActiveDevicesCount >= this.maximumActiveDevicesAllowedPerUser;
    if (hasReachedDeviceLimit) {
      return {
        isRegistrationAllowed: false,
        rejectionReasonIfNotAllowed: `User has reached the maximum limit of ${this.maximumActiveDevicesAllowedPerUser} active devices`,
      };
    }

    return { isRegistrationAllowed: true };
  }

  private countDevicesActiveWithinThreshold(devices: Device[]): number {
    return devices.filter(device =>
      device.hasBeenActiveWithinDays(this.deviceActivityThresholdInDays)
    ).length;
  }
}