import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from './entities/ticket.entity.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { UsersService } from '../users/users.service.js';
import { NotificationsClient } from '../notifications-client/notifications-client.service.js';
import { NotificationType } from '@desk/contracts';

@Injectable()
export class TicketsService {

  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
    private readonly usersService: UsersService,
    private readonly notifications: NotificationsClient, 
  ) {}

  async create(dto: CreateTicketDto & { requesterId: string }) {
    return this.ticketRepository.save(new Ticket(dto));
  }

  async assign(id: string, agentId: string): Promise<Ticket> {
    const ticket = await this.findOne(id);
    await this.usersService.ensureIsAgent(agentId);
    ticket.assigneeId = agentId;
    const saved = await this.ticketRepository.save(ticket);

    await this.notifications.notify({
      recipientId: agentId,
      type: NotificationType.TICKET_ASSIGNED,
      payload: { ticketId: saved.id, title: saved.title },
    });
    return saved;
  }

  async resolve(id: string): Promise<Ticket> {
    const ticket = await this.findOne(id);
    ticket.resolve();
    const saved = await this.ticketRepository.save(ticket);

    await this.notifications.notify({
      recipientId: saved.requesterId,
      type: NotificationType.TICKET_RESOLVED,
      payload: { ticketId: saved.id, title: saved.title },
    });
    return saved;
  }

  findAll() {
    return this.ticketRepository.find();
  }

  async findOne(id: string): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({ where: { id } });
    if (!ticket) throw new NotFoundException(`Chamado ${id} não encontrado.`);
    return ticket;
  }

  async update(id: string, updateTicketDto: UpdateTicketDto) {
    const ticket = await this.ticketRepository.findOneOrFail({ where: { id } });
    updateTicketDto.title && (ticket.title = updateTicketDto.title);
    updateTicketDto.description && (ticket.description = updateTicketDto.description);
    updateTicketDto.status && (ticket.status = updateTicketDto.status);
    return this.ticketRepository.save(ticket);
  }

  async remove(id: string): Promise<void> {
    const ticket = await this.findOne(id);
    await this.ticketRepository.remove(ticket);
  }
}
