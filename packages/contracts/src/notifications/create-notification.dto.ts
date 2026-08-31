import { IsEnum, IsObject, IsOptional, IsString, IsUUID } from 'class-validator';
import { NotificationType } from './notification-type.enum.js';

export class CreateNotificationDto {
  @IsUUID()
  recipientId: string;

  @IsEnum(NotificationType)
  type: NotificationType;

  @IsObject()
  payload: Record<string, any>;

  @IsOptional()
  @IsString()
  channel?: string;
}
