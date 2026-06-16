import { Controller, Post, Body, Get, Patch, Param, UseGuards, Query } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WebhookDto } from './dto/webhook.dto';
import { IpWhitelistGuard } from './ip-whitelist.guard';

@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @UseGuards(IpWhitelistGuard)
  @Post('webhook')
  async handleWebhook(@Body() payload: WebhookDto) {
    const alert = await this.alertsService.ingestAlert(payload);
    return { success: true, alertId: alert.id };
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAlerts(@Query('limit') limit?: string) {
    return this.alertsService.getAlerts(limit ? parseInt(limit, 10) : 50);
  }

  @UseGuards(JwtAuthGuard)
  @Get('analytics')
  async getAnalytics() {
    return this.alertsService.getAnalytics();
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.alertsService.updateStatus(parseInt(id, 10), status);
  }
}
