export abstract class DeviceDomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class DeviceNotFoundError extends DeviceDomainError {
  constructor(deviceId: string) {
    super(`Device with id ${deviceId} not found`);
  }
}

export class DeviceIdentifierNotFoundError extends DeviceDomainError {
  constructor(deviceIdentifier: string) {
    super(`Device with identifier ${deviceIdentifier} not found`);
  }
}

export class DuplicateDeviceError extends DeviceDomainError {
  constructor(deviceIdentifier: string) {
    super(`Device with identifier ${deviceIdentifier} already exists`);
  }
}

export class DeviceLimitExceededError extends DeviceDomainError {
  constructor(userId: string, currentCount: number, maxLimit: number) {
    super(
      `User ${userId} has reached the device limit. Current: ${currentCount}, Max allowed: ${maxLimit}`
    );
  }
}

export class InvalidDeviceOwnershipError extends DeviceDomainError {
  constructor(deviceId: string, userId: string) {
    super(`Device ${deviceId} is not owned by user ${userId}`);
  }
}