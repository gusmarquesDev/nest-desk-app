// tabela tickets no banco de dados

import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import  crypto from 'crypto';
export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;
  
  @Column({type: 'simple-enum', enum: TicketStatus, default: TicketStatus.OPEN})
  status: TicketStatus;

  @Column({ type: 'simple-enum', enum: TicketPriority, default: TicketPriority.LOW })
  priority: TicketPriority;

  @Column('uuid', { name: 'requester_id' })
  requesterId: string;

  @Column('uuid', { name: 'assignee_id', nullable: true })
  assigneeId: string | null;

  @CreateDateColumn({ name: 'created_at', nullable: true, type: 'timestamptz' })
  createdAt: Date | null;

  @UpdateDateColumn({ name: 'updated_at', nullable: true, type: 'timestamptz' })
  updatedAt: Date | null;

  @Column({ name: 'finished_at', nullable: true, type: 'timestamptz' })
  finishedAt: Date | null;

  constructor(props: {
    title: string,
    description: string,
    requesterId?: string,
    assigneeId?: string | null,
    priority?: TicketPriority,
    status?: TicketStatus,
    createdAt?: Date | null,
    updatedAt?: Date | null,
    finishedAt?: Date | null
  }, id?: string ){
      Object.assign(this, props);
      this.id = id ?? crypto.randomUUID();
  }

  resolve(): void {
    this.status = TicketStatus.RESOLVED;
    this.finishedAt = new Date();
  }
}
