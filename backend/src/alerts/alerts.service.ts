import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EventsGateway } from '../events/events.gateway';

@Injectable()
export class AlertsService {
  constructor(
    private prisma: PrismaService,
    private eventsGateway: EventsGateway
  ) {}

  determineSeverity(attackType: string): string {
    const critical = ['SQL Injection', 'DDoS', 'Malware Download'];
    const high = ['Cross-Site Scripting (XSS)', 'Brute Force'];
    const medium = ['Port Scan'];

    if (critical.includes(attackType)) return 'Critique';
    if (high.includes(attackType)) return 'Haute';
    if (medium.includes(attackType)) return 'Moyenne';
    return 'Faible';
  }

  async ingestAlert(payload: any) {
    const severity = this.determineSeverity(payload.attackType);

    // Create a mock device if it doesn't exist, just for simulator
    let device = await this.prisma.device.findUnique({ where: { id: payload.deviceId }});
    if (!device) {
       device = await this.prisma.device.create({
         data: {
           id: payload.deviceId,
           hostname: `Device-${payload.deviceId}`,
           ipAddress: payload.destinationIp,
           deviceType: 'Router',
           status: 'Active'
         }
       })
    }

    const alert = await this.prisma.alert.create({
      data: {
        deviceId: device.id,
        sourceIp: payload.sourceIp,
        destinationIp: payload.destinationIp,
        alertType: payload.attackType,
        severity,
        payload: payload.payloadData || JSON.stringify(payload),
        status: 'Nouveau',
        timestamp: new Date(payload.timestamp || new Date()),
      },
      include: {
        device: true
      }
    });

    this.eventsGateway.broadcastAlert(alert);

    return alert;
  }

  async getAlerts(limit: number = 50) {
    return this.prisma.alert.findMany({
      take: limit,
      orderBy: { timestamp: 'desc' },
      include: { device: true },
    });
  }

  async getAnalytics() {
    const yesterday = new Date();
    yesterday.setHours(yesterday.getHours() - 24);

    const alerts = await this.prisma.alert.findMany({
      where: {
        timestamp: {
          gte: yesterday,
        },
      },
    });

    const severityCounts = {
      Faible: 0,
      Moyenne: 0,
      Haute: 0,
      Critique: 0,
    };

    const volumeByHour: Record<string, number> = {};

    alerts.forEach((alert) => {
      severityCounts[alert.severity as keyof typeof severityCounts]++;

      const hour = alert.timestamp.toISOString().slice(0, 13) + ':00:00Z'; // Group by hour
      if (!volumeByHour[hour]) volumeByHour[hour] = 0;
      volumeByHour[hour]++;
    });

    return {
      severityCounts,
      volumeByHour: Object.entries(volumeByHour).map(([time, count]) => ({ time, count })).sort((a, b) => a.time.localeCompare(b.time)),
    };
  }

  async updateStatus(id: number, status: string) {
    return this.prisma.alert.update({
      where: { id },
      data: { status },
    });
  }
}
