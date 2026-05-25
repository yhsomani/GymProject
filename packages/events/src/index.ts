/**
 * Events Package
 * 
 * Domain events for event-driven architecture
 */

export interface DomainEvent {
  id: string;
  type: string;
  aggregateType: string;
  aggregateId: string;
  payload: any;
  metadata: EventMetadata;
  timestamp: Date;
  version: number;
}

export interface EventMetadata {
  tenantId?: string;
  userId?: string;
  correlationId?: string;
  causationId?: string;
  source: string;
  headers?: Record<string, string>;
}

export interface EventPublisher {
  publish<T extends DomainEvent>(event: T): Promise<void>;
  publishBatch<T extends DomainEvent>(events: T[]): Promise<void>;
}

export interface EventHandler<T extends DomainEvent = DomainEvent> {
  handle(event: T): Promise<void>;
  getEventTypes(): string[];
}

export interface EventBus {
  subscribe(handler: EventHandler): void;
  unsubscribe(handler: EventHandler): void;
  publish<T extends DomainEvent>(event: T): Promise<void>;
}

// Tenant Events
export class TenantCreatedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'tenant.created';
  readonly aggregateType = 'tenant';
  readonly aggregateId: string;
  readonly payload: TenantPayload;
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(tenantId: string, payload: TenantPayload, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = tenantId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

export class TenantUpdatedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'tenant.updated';
  readonly aggregateType = 'tenant';
  readonly aggregateId: string;
  readonly payload: TenantPayload & { changes: string[] };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(tenantId: string, payload: TenantPayload & { changes: string[] }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = tenantId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

export class TenantDeletedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'tenant.deleted';
  readonly aggregateType = 'tenant';
  readonly aggregateId: string;
  readonly payload: { deletedAt: Date };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(tenantId: string, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = tenantId;
    this.payload = { deletedAt: new Date() };
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

// Membership Events
export class MemberInvitedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'membership.invited';
  readonly aggregateType = 'membership';
  readonly aggregateId: string;
  readonly payload: { email: string; role: string; invitedBy: string };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(membershipId: string, payload: { email: string; role: string; invitedBy: string }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = membershipId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

export class MemberJoinedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'membership.joined';
  readonly aggregateType = 'membership';
  readonly aggregateId: string;
  readonly payload: { userId: string; role: string };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(membershipId: string, payload: { userId: string; role: string }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = membershipId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

// Webhook Events
export class WebhookTriggeredEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'webhook.triggered';
  readonly aggregateType = 'webhook';
  readonly aggregateId: string;
  readonly payload: { url: string; event: string; deliveryId: string };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(webhookId: string, payload: { url: string; event: string; deliveryId: string }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = webhookId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

export class WebhookDeliveryFailedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'webhook.delivery_failed';
  readonly aggregateType = 'webhook';
  readonly aggregateId: string;
  readonly payload: { deliveryId: string; error: string; attempts: number };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(webhookId: string, payload: { deliveryId: string; error: string; attempts: number }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = webhookId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

// Audit Events
export class AuditLogCreatedEvent implements DomainEvent {
  readonly id: string;
  readonly type = 'audit.created';
  readonly aggregateType = 'audit';
  readonly aggregateId: string;
  readonly payload: { action: string; resource: string; userId: string };
  readonly metadata: EventMetadata;
  readonly timestamp: Date;
  readonly version = 1;

  constructor(auditId: string, payload: { action: string; resource: string; userId: string }, metadata: EventMetadata) {
    this.id = crypto.randomUUID();
    this.aggregateId = auditId;
    this.payload = payload;
    this.metadata = metadata;
    this.timestamp = new Date();
  }
}

export interface TenantPayload {
  name: string;
  slug: string;
  plan: string;
  adminEmail: string;
}
