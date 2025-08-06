import { Field, ObjectType, ID } from '@nestjs/graphql';
import { Device } from '../../../devices/domain/entities/device.aggregate';

export type SessionId = string;
export type DeviceId = string;

@ObjectType()
export class Session {
  private constructor(
    private readonly id: SessionId,
    private readonly deviceId: DeviceId,
    private readonly token: string,
    private expiresAt: Date,
    private isActive: boolean,
    private readonly createdAt: Date,
  ) {}

  static create(
    id: SessionId,
    deviceId: DeviceId,
    token: string,
    expiresAt: Date,
  ): Session {
    return new Session(
      id,
      deviceId,
      token,
      expiresAt,
      true,
      new Date(),
    );
  }

  static reconstitute(data: {
    id: string;
    deviceId: string;
    token: string;
    expiresAt: Date;
    isActive: boolean;
    createdAt: Date;
  }): Session {
    return new Session(
      data.id,
      data.deviceId,
      data.token,
      data.expiresAt,
      data.isActive,
      data.createdAt,
    );
  }

  deactivate(): void {
    this.isActive = false;
  }

  hasExpired(): boolean {
    return new Date() > this.expiresAt;
  }

  isValidSession(): boolean {
    return this.isActive && !this.hasExpired();
  }

  toSnapshot() {
    return {
      id: this.id,
      deviceId: this.deviceId,
      token: this.token,
      expiresAt: this.expiresAt,
      isActive: this.isActive,
      createdAt: this.createdAt,
    };
  }

  @Field(() => ID)
  get sessionId(): SessionId {
    return this.id;
  }

  @Field()
  get associatedDeviceId(): DeviceId {
    return this.deviceId;
  }

  @Field()
  get sessionToken(): string {
    return this.token;
  }

  @Field()
  get expirationDate(): Date {
    return this.expiresAt;
  }

  @Field()
  get isSessionActive(): boolean {
    return this.isActive;
  }

  @Field()
  get sessionCreatedAt(): Date {
    return this.createdAt;
  }

  @Field(() => Device, { nullable: true })
  device?: Device;
}