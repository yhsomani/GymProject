/**
 * Notification Domain Events
 */

export class NotificationCreatedEvent {
  constructor(
    public readonly notificationId: string,
    public readonly tenantId: string,
    public readonly userId: string,
    public readonly channel: string,
    public readonly type: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class NotificationSentEvent {
  constructor(
    public readonly notificationId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class NotificationDeliveredEvent {
  constructor(
    public readonly notificationId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class NotificationFailedEvent {
  constructor(
    public readonly notificationId: string,
    public readonly reason: string,
    public readonly retryCount: number,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class NotificationReadEvent {
  constructor(
    public readonly notificationId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
