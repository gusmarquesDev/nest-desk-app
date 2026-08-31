import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNotificationDto } from '@desk/contracts';
import { Notification, NotificationStatus } from './entities/notification.entity.js';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(Notification)
    private readonly repo: Repository<Notification>,
  ) {}

  async create(dto: CreateNotificationDto): Promise<Notification> {
    const notification = this.repo.create({
      recipientId: dto.recipientId,
      type: dto.type,
      payload: dto.payload,
      channel: dto.channel ?? 'EMAIL',
      status: NotificationStatus.PENDING,
    });
    await this.repo.save(notification);

    try {
      await this.send(notification);
      notification.status = NotificationStatus.SENT;
    } catch (err) {
      notification.status = NotificationStatus.FAILED;
      this.logger.error(`Falha ao enviar notificação ${notification.id}`, err);
    }
    return this.repo.save(notification);
  }

  findAll(): Promise<Notification[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  private async send(notification: Notification): Promise<void> {
    this.logger.log(
      `[EMAIL] destinatário=${notification.recipientId} tipo=${notification.type} payload=${JSON.stringify(notification.payload)}`,
    );
  }
}
