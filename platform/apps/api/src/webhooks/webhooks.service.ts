import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWebhookDto, UpdateWebhookDto } from './dto/webhooks.dto';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import * as crypto from 'crypto';

@Injectable()
export class WebhooksService {
  constructor(
    private prisma: PrismaService,
    @InjectQueue('webhooks') private webhookQueue: Queue,
  ) {}

  async create(dto: CreateWebhookDto) {
    const secret = dto.secret || crypto.randomBytes(32).toString('hex');
    return this.prisma.webhook.create({
      data: {
        name: dto.name,
        url: dto.url,
        event: dto.event,
        isActive: dto.isActive ?? true,
        headers: dto.headers || {},
        secret,
      },
    });
  }

  async findAll() {
    return this.prisma.webhook.findMany({
      where: { isDeleted: false },
      include: {
        logs: {
          take: 5,
          orderBy: { timestamp: 'desc' },
          select: { id: true, status: true, timestamp: true, responseCode: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const webhook = await this.prisma.webhook.findUnique({
      where: { id },
      include: {
        logs: {
          orderBy: { timestamp: 'desc' },
          take: 20,
        },
      },
    });
    if (!webhook) {
      throw new NotFoundException(`Webhook with ID ${id} not found`);
    }
    return webhook;
  }

  async update(id: string, dto: UpdateWebhookDto) {
    const existing = await this.prisma.webhook.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Webhook with ID ${id} not found`);
    }
    return this.prisma.webhook.update({
      where: { id },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.url && { url: dto.url }),
        ...(dto.event && { event: dto.event }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
        ...(dto.headers && { headers: dto.headers }),
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.webhook.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Webhook with ID ${id} not found`);
    }
    // Soft delete
    return this.prisma.webhook.update({
      where: { id },
      data: { isDeleted: true },
    });
  }

  async test(id: string) {
    const webhook = await this.findOne(id);
    if (!webhook.isActive) {
      throw new BadRequestException('Webhook is not active');
    }

    // Queue a test webhook delivery
    await this.webhookQueue.add('deliver', {
      webhookId: id,
      url: webhook.url,
      event: 'webhook.test',
      data: { message: 'This is a test webhook', timestamp: new Date().toISOString() },
      secret: webhook.secret,
      headers: webhook.headers,
    });

    return { message: 'Test webhook queued for delivery' };
  }

  async getLogs(webhookId: string) {
    const webhook = await this.prisma.webhook.findUnique({ where: { id: webhookId } });
    if (!webhook) {
      throw new NotFoundException(`Webhook with ID ${webhookId} not found`);
    }
    return this.prisma.webhookLog.findMany({
      where: { webhookId },
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  }

  async triggerEvent(event: string, data: any, tenantId: string) {
    const webhooks = await this.prisma.webhook.findMany({
      where: {
        event,
        isActive: true,
        isDeleted: false,
      },
    });

    for (const webhook of webhooks) {
      await this.webhookQueue.add('deliver', {
        webhookId: webhook.id,
        url: webhook.url,
        event,
        data,
        secret: webhook.secret,
        headers: webhook.headers,
      });
    }
  }
}
