import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/roles.guard';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('audit-logs')
  getAuditLogs() {
    return this.adminService.getAuditLogs();
  }

  @Get('allowed-ips')
  getAllowedIps() {
    return this.adminService.getAllowedIps();
  }

  @Post('allowed-ips')
  async addAllowedIp(@Body('ipAddress') ipAddress: string, @Body('name') name: string, @Req() req: any) {
    const ip = await this.adminService.addAllowedIp(ipAddress, name);
    await this.adminService.createAuditLog(req.user.userId, 'ADD_IP_WHITELIST', `Added IP ${ipAddress} to whitelist.`);
    return ip;
  }

  @Delete('allowed-ips/:id')
  async removeAllowedIp(@Param('id') id: string, @Req() req: any) {
    await this.adminService.removeAllowedIp(Number(id));
    await this.adminService.createAuditLog(req.user.userId, 'REMOVE_IP_WHITELIST', `Removed IP ID ${id} from whitelist.`);
    return { success: true };
  }
}
