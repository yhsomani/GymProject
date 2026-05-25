import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWebhookDto, UpdateWebhookDto, WebhookEvent } from '../dto/webhook.dto';
import { Webhook, WebhookDelivery } from '../entities/webhook.entity';

@Injectable()
export class WebhooksService {
  private webhooks: Map<string, Webhook> = new Map();
  private deliveries: Map<string, WebhookDelivery> = new Map();

  async create(dto: CreateWebhookDto): Promise<Webhook> {
    const webhook: Webhook = {
      id: crypto.randomUUID(),
      tenantId: dto.tenantId,
      url: dto.url,
      events: dto.events,
      secret: dto.secret || crypto.randomBytes(32).toString('hex'),
      headers: dto.headers,
      active: dto.active ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.webhooks.set(webhook.id, webhook);
    return webhook;
  }

  async findAllByTenant(tenantId: string): Promise<Webhook[]> {
    return Array.from(this.webhooks.values()).filter(w => w.tenantId === tenantId);
  }

  async findOne(id: string): Promise<Webhook> {
    const webhook = this.webhooks.get(id);
    if (!webhook) {
      throw new NotFoundException(`Webhook with ID ${id} not found`);
    }
    return webhook;
  }

  async update(id: string, dto: UpdateWebhookDto): Promise<Webhook> {
    const webhook = await this.findOne(id);
    
    const updated: Webhook = {
      ...webhook,
      url: dto.url ?? webhook.url,
      events: dto.events ?? webhook.events,
      secret: dto.secret ?? webhook.secret,
      headers: dto.headers ?? webhook.headers,
      active: dto.active ?? webhook.active,
      updatedAt: new Date(),
    };

    this.webhooks.set(id, updated);
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    this.webhooks.delete(id);
  }

  async trigger(event: WebhookEvent, payload: Record<string, any>, tenantId: string): Promise<WebhookDelivery[]> {
    const webhooks = Array.from(this.webhooks.values()).filter(
      w => w.tenantId === tenantId && w.active && w.events.includes(event),
    );

    const deliveries: WebhookDelivery[] = [];

    for (const webhook of webhooks) {
      const delivery: WebhookDelivery = {
        id: crypto.randomUUID(),
        webhookId: webhook.id,
        event,
        payload,
        status: 'pending',
        attempts: 0,
        createdAt: new Date(),
      };

      // In a real implementation, this would use a queue (BullMQ) to send the webhook
      // For now, we'll simulate a successful delivery
      try {
        // Simulate HTTP request
        delivery.status = 'success';
        delivery.responseCode = 200;
        delivery.responseBody = JSON.stringify({ received: true });
        delivery.deliveredAt = new Date();
      } catch (error) {
        delivery.status = 'failed';
        delivery.responseBody = error.message;
      }

      this.deliveries.set(delivery.id, delivery);
      deliveries.push(delivery);
    }

    return deliveries;
  }

  async getDeliveries(webhookId: string): Promise<WebhookDelivery[]> {
    return Array.from(this.deliveries.values()).filter(d => d.webhookId === webhookId);
  }

  async redeliver(deliveryId: string): Promise<WebhookDelivery> {
    const delivery = this.deliveries.get(deliveryId);
    if (!delivery) {
      throw new NotFoundException(`Delivery with ID ${deliveryId} not found`);
    }

    delivery.attempts += 1;
    delivery.status = 'pending';

    // Simulate redelivery
    try {
      delivery.status = 'success';
      delivery.responseCode = 200;
      delivery.deliveredAt = new Date();
    } catch (error) {
      delivery.status = 'failed';
    }

    this.deliveries.set(deliveryId, delivery);
    return delivery;
  }
}
