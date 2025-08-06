export type DeviceId = string;
export type UserId = string;
export type DeviceIdentifier = string;

export enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TV = 'tv',
  TABLET = 'tablet',
}

export class Device {
  private constructor(
    private readonly id: DeviceId,
    private readonly userId: UserId,
    private readonly deviceIdentifier: DeviceIdentifier,
    private deviceName: string,
    private readonly deviceType: DeviceType | null,
    private lastActiveAt: Date,
    private readonly registeredAt: Date,
  ) {}

  static registerNewDevice(
    id: DeviceId,
    userId: UserId,
    deviceIdentifier: DeviceIdentifier,
    deviceName: string,
    deviceType: string | null,
  ): Device {
    const type = deviceType ? this.parseDeviceType(deviceType) : null;
    
    return new Device(
      id,
      userId,
      deviceIdentifier,
      deviceName,
      type,
      new Date(),
      new Date(),
    );
  }


  updateDeviceName(newName: string): void {
    if (!newName || newName.trim().length === 0) {
      throw new Error('Device name cannot be empty');
    }
    this.deviceName = newName;
  }

  recordActivity(): void {
    this.lastActiveAt = new Date();
  }

  hasBeenActiveWithinDays(days: number): boolean {
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - days);
    return this.lastActiveAt > daysAgo;
  }

  isOwnedBy(userId: UserId): boolean {
    return this.userId === userId;
  }

  getDaysSinceLastActivity(): number {
    const now = new Date();
    const diffInMs = now.getTime() - this.lastActiveAt.getTime();
    return Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  }

  private static parseDeviceType(type: string): DeviceType {
    const normalizedType = type.toLowerCase();
    if (!Object.values(DeviceType).includes(normalizedType as DeviceType)) {
      throw new Error(`Invalid device type: ${type}`);
    }
    return normalizedType as DeviceType;
  }

  toSnapshot() {
    return {
      id: this.id,
      userId: this.userId,
      deviceId: this.deviceIdentifier,
      deviceName: this.deviceName,
      deviceType: this.deviceType,
      lastActiveAt: this.lastActiveAt,
      createdAt: this.registeredAt,
    };
  }
}