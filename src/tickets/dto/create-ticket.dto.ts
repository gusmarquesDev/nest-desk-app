import { IsDateString, IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { TicketPriority, TicketStatus } from "../entities/ticket.entity.js"

export class CreateTicketDto {
    @IsString()
    title: string;

    @IsString()
    description: string;
    
    @IsUUID()
    requesterId: string;

    @IsOptional()
    @IsUUID()
    assigneeId?: string | null;

    @IsOptional()
    @IsEnum(TicketPriority)
    priority?: TicketPriority;

    @IsOptional()
    @IsEnum(TicketStatus)
    status?: TicketStatus;

    @IsOptional()
    @IsDateString()
    createdAt?: Date | null;

    @IsOptional()
    @IsDateString()
    updatedAt?: Date | null;
}
