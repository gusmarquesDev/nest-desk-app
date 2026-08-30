import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsController } from './tickets.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity.js';


@Module({
  imports: [TypeOrmModule.forFeature([Ticket])], // registra as entidades que eu quero usar aqui 
  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}
