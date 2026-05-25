/**
 * Notification Aggregate Root
 * 
 * Encapsulates all business logic related to notifications
 * including delivery, status tracking, and channel management.
 */

import { AggregateRoot } from '@nestjs/cqrs';

export type NotificationChannel = 'email' | 'whatsapp' | 'sms' | 'push' | 'in-app';
export type NotificationStatus = 'pending' | 'sent' | 'delivered' | 'failed' | 'read';
export type NotificationType = 'transactional' | 'marketing' | 'alert' | 'reminder';

export interface NotificationProps {
  id: string;
  tenantId: string;
  userId?: string;
  type: NotificationType;
  channel: NotificationChannel;
  subject?: string;
  body: string;
  data?: Record<string, unknown>;
  status: NotificationStatus;
  scheduledAt?: Date;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  failedAt?: Date;
  failureReason?: string;
  retryCount: number;
  createdAt: Date;
}

export class NotificationAggregate extends AggregateRoot {
  constructor(private readonly props: NotificationProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getStatus(): NotificationStatus {
    return this.props.status;
  }

  getChannel(): NotificationChannel {
    return this.props.channel;
  }

  markSent(): void {
    this.props.status = 'sent';
    this.props.sentAt = new Date();
    this.apply(new NotificationSentEvent(this.props.id));
  }

  markDelivered(): void {
    if (this.props.status === 'sent') {
      this.props.status = 'delivered';
      this.props.deliveredAt = new Date();
      this.apply(new NotificationDeliveredEvent(this.props.id));
    }
  }

  markRead(): void {
    if (['delivered', 'sent'].includes(this.props.status)) {
      this.props.status = 'read';
      this.props.readAt = new Date();
      this.apply(new NotificationReadEvent(this.props.id));
    }
  }

  markFailed(reason: string): void {
    this.props.status = 'failed';
    this.props.failedAt = new Date();
    this.props.failureReason = reason;
    this.apply(new NotificationFailedEvent(this.props.id, reason));
  }

  incrementRetry(): void {
    this.props.retryCount += 1;
    this.props.status = 'pending';
    this.apply(new NotificationRetryEvent(this.props.id, this.props.retryCount));
  }

  schedule(scheduledAt: Date): void {
    this.props.scheduledAt = scheduledAt;
    this.props.status = 'pending';
    this.apply(new NotificationScheduledEvent(this.props.id, scheduledAt));
  }
}

// Domain Events
export class NotificationCreatedEvent {
  constructor(public readonly notificationId: string, public readonly props: NotificationProps) {}
}

export class NotificationSentEvent {
  constructor(public readonly notificationId: string) {}
}

export class NotificationDeliveredEvent {
  constructor(public readonly notificationId: string) {}
}

export class NotificationReadEvent {
  constructor(public readonly notificationId: string) {}
}

export class NotificationFailedEvent {
  constructor(
    public readonly notificationId: string,
    public readonly reason: string,
  ) {}
}

export class NotificationRetryEvent {
  constructor(
    public readonly notificationId: string,
    public readonly retryCount: number,
  ) {}
}

export class NotificationScheduledEvent {
  constructor(
    public readonly notificationId: string,
    public readonly scheduledAt: Date,
  ) {}
}
