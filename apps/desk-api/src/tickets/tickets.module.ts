import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsController } from './tickets.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity.js';
import { UsersModule } from '../users/users.module.js';
import { AuthModule } from '../auth/auth.module.js';
import { NotificationsClientModule } from '../notifications-client/notifications-client.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ticket]),
    UsersModule,
    AuthModule,
    NotificationsClientModule,
  ],
  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}
