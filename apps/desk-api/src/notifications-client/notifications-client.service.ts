import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import type { CreateNotificationDto } from '@desk/contracts';

@Injectable()
export class NotificationsClient {
  private readonly logger = new Logger(NotificationsClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly http: HttpService,
    config: ConfigService,
  ) {
    this.baseUrl = config.get('NOTIFICATIONS_URL')!;
  }

  async notify(input: CreateNotificationDto): Promise<void> {
    try {
      await firstValueFrom(this.http.post(`${this.baseUrl}/notifications`, input));
    } catch (err: any) {
      this.logger.error(
        `Falha ao notificar (${input.type}) para ${input.recipientId}`,
        err?.message ?? err,
      );
    }
  }
}
