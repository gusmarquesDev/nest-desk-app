import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';

@Controller()
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('messages')
  create(@Body() dto: CreateMessageDto) {
    return this.messagesService.create(dto);
  }

  // GET /tickets/:ticketId/messages
  @Get('tickets/:ticketId/messages')
  findByTicket(@Param('ticketId', ParseUUIDPipe) ticketId: string) {
    return this.messagesService.findByTicket(ticketId);
  }
}