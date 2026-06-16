import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getAuditLogs() {
    return this.prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
      },
    });
  }

  async createAuditLog(userId: number | null, action: string, details: string) {
    return this.prisma.auditLog.create({
      data: {
        userId,
        action,
        details,
      },
    });
  }

  async getAllowedIps() {
    return this.prisma.allowedIp.findMany();
  }

  async addAllowedIp(ipAddress: string, name: string) {
    return this.prisma.allowedIp.create({
      data: {
        ipAddress,
        name,
      },
    });
  }

  async removeAllowedIp(id: number) {
    return this.prisma.allowedIp.delete({
      where: { id },
    });
  }
}
