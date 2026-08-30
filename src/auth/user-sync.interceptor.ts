import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class UserSyncInterceptor implements NestInterceptor {
  constructor(private readonly usersService: UsersService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const user = context.switchToHttp().getRequest().user;
    if (user?.id) {
      this.usersService.upsertFromToken(user).catch(() => null);
    }
    return next.handle();
  }
}
