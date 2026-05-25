/**
 * Tenant Domain Events
 */

export class TenantCreatedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly name: string,
    public readonly slug: string,
    public readonly tier: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class TenantActivatedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class TenantSuspendedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly reason: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class TenantDeletedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class TenantTierChangedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly oldTier: string,
    public readonly newTier: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
