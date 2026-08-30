import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsController } from './tickets.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ticket]),// registra as entidades que eu quero usar aqui
    UsersModule,
  ],  

  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}
