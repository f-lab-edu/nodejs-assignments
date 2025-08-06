import { Injectable } from '@nestjs/common';

@Injectable()
export class DeviceAnalyticsService {
  calculateActiveDeviceCountWithinDays(devices: any[], days: number): number {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return devices.filter(device => 
      new Date(device.lastActiveAt) > cutoffDate
    ).length;
  }
  
  getDefaultActiveDeviceDays(): number {
    return 30;
  }
}