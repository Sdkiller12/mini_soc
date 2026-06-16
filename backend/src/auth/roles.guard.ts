import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private requiredRole: string) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) return false;

    return user.role === this.requiredRole;
  }
}

@Injectable()
export class AdminGuard extends RolesGuard {
  constructor() {
    super('Administrator');
  }
}
