import { TicketPriority, TicketStatus } from "../entities/ticket.entity.js"


export class CreateTicketDto {
    title: string;
    description: string;
    requesterId: string;
    assigneeId?: string | null;
    priority?: TicketPriority;
    status?: TicketStatus;
    createdAt?: Date | null;
    updatedAt?: Date | null;
}
