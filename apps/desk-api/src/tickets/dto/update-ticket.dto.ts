import { PartialType } from '@nestjs/mapped-types';
import { TicketStatus, TicketPriority } from '../entities/ticket.entity.js';


class updateDTO {
        title: string;
        description: string;
        assigneeId?: string | null;
        priority?: TicketPriority;
        status?: TicketStatus;
        updatedAt?: Date | null;
        finishedAt?: Date | null
}
export class UpdateTicketDto extends PartialType(updateDTO) {}
