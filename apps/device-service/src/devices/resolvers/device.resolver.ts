import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { Device } from '../dto/device.object';
import { CreateDeviceInput } from '../dto/create-device.input';
import { GetUserDevicesArgs } from '../dto/get-user-devices.args';
import { GetDeviceByIdArgs } from '../dto/get-device-by-id.args';
import { GetDeviceByDeviceIdArgs } from '../dto/get-device-by-device-id.args';
import { GetUserDevicesQueryHandler } from '../application/queries/get-user-devices.query';
import { GetDeviceDetailQueryHandler } from '../application/queries/get-device-detail.query';
import { RegisterDeviceCommandHandler } from '../application/commands/register-device.command';
import { DeviceAnalyticsService } from '../domain/services/device-analytics.service';

@Resolver(() => Device)
export class DeviceResolver {
  constructor(
    private readonly getUserDevicesQuery: GetUserDevicesQueryHandler,
    private readonly getDeviceDetailQuery: GetDeviceDetailQueryHandler,
    private readonly registerDeviceCommand: RegisterDeviceCommandHandler,
    private readonly deviceAnalyticsService: DeviceAnalyticsService,
  ) {}
  
  @Mutation(() => Device, { description: '새 디바이스 등록' })
  async registerDevice(
    @Args('input') input: CreateDeviceInput,
  ): Promise<Device> {
    try {
      const deviceId = await this.registerDeviceCommand.execute({
        userId: input.userId,
        deviceIdentifier: input.deviceId,
        deviceName: input.deviceName,
        deviceType: input.deviceType,
      });
      
      const registeredDevice = await this.getDeviceDetailQuery.executeByPrimaryId(deviceId);
      
      if (!registeredDevice) {
        throw new Error(`Device registration succeeded but could not retrieve device with id ${deviceId}`);
      }
      
      return registeredDevice;
    } catch (error) {
      if (error.name === 'DuplicateDeviceError') {
        throw new ConflictException(error.message);
      }
      
      if (error.name === 'DeviceLimitExceededError') {
        throw new BadRequestException(error.message);
      }
      
      throw error;
    }
  }
  
  @Query(() => Device, { description: '시스템 ID로 디바이스 조회' })
  async getDeviceById(@Args() args: GetDeviceByIdArgs) {
    const device = await this.getDeviceDetailQuery.executeByPrimaryId(args.id);
    
    if (!device) {
      throw new NotFoundException(`Device with id ${args.id} not found`);
    }
    
    return device;
  }
  
  @Query(() => Device, { description: '디바이스 고유 식별자로 조회' })
  async getDeviceByDeviceId(@Args() args: GetDeviceByDeviceIdArgs) {
    const device = await this.getDeviceDetailQuery.executeByDeviceIdentifier(args.deviceId);
    
    if (!device) {
      throw new NotFoundException(`Device with identifier ${args.deviceId} not found`);
    }
    
    return device;
  }
  
  @Query(() => [Device], { description: '사용자의 모든 디바이스 조회' })
  async getUserDevices(@Args() args: GetUserDevicesArgs) {
    return this.getUserDevicesQuery.execute(args.userId);
  }
  
  @Query(() => Number, { description: '활성 디바이스 수 조회' })
  async getActiveDeviceCount(@Args() args: GetUserDevicesArgs) {
    const devices = await this.getUserDevicesQuery.execute(args.userId);
    const defaultDays = this.deviceAnalyticsService.getDefaultActiveDeviceDays();
    return this.deviceAnalyticsService.calculateActiveDeviceCountWithinDays(devices, defaultDays);
  }
}