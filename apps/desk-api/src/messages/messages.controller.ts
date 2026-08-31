import { Body, Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';

@Controller()
@UseGuards(JwtAuthGuard)
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('messages')
  create(@Body() dto: CreateMessageDto, @CurrentUser() user: any) {
    return this.messagesService.create({ ...dto, authorId: user.id });
  }

  @Get('tickets/:ticketId/messages')
  findByTicket(@Param('ticketId', ParseUUIDPipe) ticketId: string) {
    return this.messagesService.findByTicket(ticketId);
  }
}
