import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';

@Injectable()
export class GetDeviceDetailQueryHandler {
  constructor(private readonly prisma: PrismaService) {}

  async executeByPrimaryId(primaryId: string) {
    return this.prisma.device.findUnique({
      where: { id: primaryId },
      select: {
        id: true,
        userId: true,
        deviceId: true,
        deviceName: true,
        deviceType: true,
        lastActiveAt: true,
        createdAt: true,
      },
    });
  }

  async executeByDeviceIdentifier(deviceIdentifier: string) {
    return this.prisma.device.findUnique({
      where: { deviceId: deviceIdentifier },
      select: {
        id: true,
        userId: true,
        deviceId: true,
        deviceName: true,
        deviceType: true,
        lastActiveAt: true,
        createdAt: true,
      },
    });
  }
}