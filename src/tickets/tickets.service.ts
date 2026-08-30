import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { InjectRepository,  } from '@nestjs/typeorm';
import { Ticket, TicketStatus } from './entities/ticket.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class TicketsService {
 
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
  ){}

  create(createTicketDto: CreateTicketDto) { // DTO - Data Transfer Object 
    const ticket = new Ticket(createTicketDto)
     if(createTicketDto.createdAt){
      ticket.status = TicketStatus.OPEN
     }

     return this.ticketRepository.save(ticket)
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
