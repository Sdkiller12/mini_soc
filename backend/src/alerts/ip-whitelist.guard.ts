import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IpWhitelistGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const clientIp = request.ip || request.connection.remoteAddress;

    const count = await this.prisma.allowedIp.count();

    // If no IPs configured, allow all (or reject all based on preference, here allowing for testing)
    if (count === 0) return true;

    const allowed = await this.prisma.allowedIp.findUnique({
      where: { ipAddress: clientIp },
    });

    if (!allowed) {
      throw new ForbiddenException('IP address not authorized to send webhooks');
    }

    return true;
  }
}
