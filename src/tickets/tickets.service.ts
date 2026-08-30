import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { InjectRepository,  } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity.js';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class TicketsService {
 
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
    private readonly usersService: UsersService,
  ){}

  async create(createTicketDto: CreateTicketDto) {
    await this.usersService.findOne(createTicketDto.requesterId);
    return this.ticketRepository.save(new Ticket(createTicketDto));
  }

   async assign(id: string, agentId: string): Promise<Ticket> {
    const ticket = await this.findOne(id);
    // regra: só atribui a um agente
    await this.usersService.ensureIsAgent(agentId);
    ticket.assigneeId = agentId;
    return this.ticketRepository.save(ticket);
  }

  findAll() {
    return this.ticketRepository.find();
  }

  findOne(id: string) {
    return this.ticketRepository.findOneOrFail({ where: { id } });
  }

 async update(id: string, updateTicketDto: UpdateTicketDto) {
     const ticket = await this.ticketRepository.findOneOrFail({ where: { id } })
     
     updateTicketDto.title && (ticket.title = updateTicketDto.title)
     updateTicketDto.description && (ticket.description = updateTicketDto.description)
     updateTicketDto.status && (ticket.status = updateTicketDto.status)
    return this.ticketRepository.save(ticket);
  }

  remove(id: number) {
    return `This action removes a #${id} ticket`;
  }
}
