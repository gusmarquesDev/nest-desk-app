import {
  Column, CreateDateColumn, Entity, PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid', { name: 'ticket_id' })
  ticketId: string; // a qual chamado pertence

  @Column('uuid', { name: 'author_id' })
  authorId: string; // quem escreveu

  @Column('text')
  content: string;

  @Column({ name: 'is_internal', default: false })
  isInternal: boolean; // nota interna do agente (cliente não vê)

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}