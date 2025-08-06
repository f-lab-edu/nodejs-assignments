import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';

@Injectable()
export class GetUserDevicesQueryHandler {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string) {
    return this.prisma.device.findMany({
      where: { userId },
      select: {
        id: true,
        userId: true,
        deviceId: true,
        deviceName: true,
        deviceType: true,
        lastActiveAt: true,
        createdAt: true,
      },
      orderBy: { lastActiveAt: 'desc' },
    });
  }
}