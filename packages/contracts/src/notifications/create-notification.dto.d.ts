import { NotificationType } from './notification-type.enum.js';
export declare class CreateNotificationDto {
    recipientId: string;
    type: NotificationType;
    payload: Record<string, any>;
    channel?: string;
}
