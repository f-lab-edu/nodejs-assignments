import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { IDeviceRepository } from '../../domain/repositories/device.repository.interface';
import { Device } from '../../domain/entities/device.aggregate';

@Injectable()
export class DeviceRepository implements IDeviceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(device: Device): Promise<void> {
    const snapshot = device.toSnapshot();
    
    await this.prisma.device.upsert({
      where: { id: snapshot.id },
      create: snapshot,
      update: {
        deviceName: snapshot.deviceName,
        deviceType: snapshot.deviceType,
        lastActiveAt: snapshot.lastActiveAt,
      },
    });
  }

  async findById(id: string): Promise<Device | null> {
    const entity = await this.prisma.device.findUnique({
      where: { id },
    });

    return entity ? Device.reconstitute(entity) : null;
  }

  async findByDeviceId(deviceId: string): Promise<Device | null> {
    const entity = await this.prisma.device.findUnique({
      where: { deviceId },
    });

    return entity ? Device.reconstitute(entity) : null;
  }

  async findByUserId(userId: string): Promise<Device[]> {
    const entities = await this.prisma.device.findMany({
      where: { userId },
      orderBy: { lastActiveAt: 'desc' },
    });

    return entities.map(entity => Device.reconstitute(entity));
  }

  async delete(id: string): Promise<void> {
    await this.prisma.device.delete({
      where: { id },
    });
  }
}