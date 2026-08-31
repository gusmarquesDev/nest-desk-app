import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TicketsModule } from './tickets/tickets.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './tickets/entities/ticket.entity.js';
import { User } from './users/entities/user.entity.js';
import { MessagesModule } from './messages/messages.module.js';
import { UsersModule } from './users/users.module.js';
import { Message } from './messages/entities/message.entity.js';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: false,
        migrations: ['dist/migrations/*.js'],
        migrationsRun: true,
      }),
    }),
    // TypeOrmModule.forRoot({
    //   type: 'better-sqlite3', // db 
    //   database: ':memory:', // utilizar a memoria do computador
    //   entities: [Ticket, User, Message], // registra todas entidades que posso usar. 
    //   synchronize: true, // indentifica os modelos e ja cria as tabelas para mim 
    // }),
    AuthModule,
    TicketsModule,
    MessagesModule,
    UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
