import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy.js';
import { UserSyncInterceptor } from './user-sync.interceptor.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [PassportModule, UsersModule],
  providers: [JwtStrategy, UserSyncInterceptor],
  exports: [PassportModule, UserSyncInterceptor],
})
export class AuthModule {}
