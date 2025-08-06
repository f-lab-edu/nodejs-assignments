import { Device } from '../entities/device.aggregate';

export interface IDeviceRepository {
  save(device: Device): Promise<void>;
  findById(id: string): Promise<Device | null>;
  findByDeviceId(deviceId: string): Promise<Device | null>;
  findByUserId(userId: string): Promise<Device[]>;
  delete(id: string): Promise<void>;
}