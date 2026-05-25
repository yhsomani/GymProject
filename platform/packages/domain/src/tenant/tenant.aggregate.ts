/**
 * Tenant Aggregate Root
 * 
 * Encapsulates all business logic related to tenant management
 * including provisioning, configuration, and lifecycle events.
 */

import { AggregateRoot } from '@nestjs/cqrs';

export interface TenantProps {
  id: string;
  name: string;
  slug: string;
  status: 'active' | 'suspended' | 'pending' | 'deleted';
  tier: 'standard' | 'enterprise' | 'premium';
  createdAt: Date;
  updatedAt: Date;
}

export class TenantAggregate extends AggregateRoot {
  constructor(private readonly props: TenantProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getName(): string {
    return this.props.name;
  }

  getSlug(): string {
    return this.props.slug;
  }

  getStatus(): TenantProps['status'] {
    return this.props.status;
  }

  getTier(): TenantProps['tier'] {
    return this.props.tier;
  }

  isActive(): boolean {
    return this.props.status === 'active';
  }

  suspend(): void {
    if (this.props.status === 'deleted') {
      throw new Error('Cannot suspend a deleted tenant');
    }
    this.props.status = 'suspended';
    this.apply(new TenantSuspendedEvent(this.props.id));
  }

  activate(): void {
    if (this.props.status === 'deleted') {
      throw new Error('Cannot activate a deleted tenant');
    }
    this.props.status = 'active';
    this.apply(new TenantActivatedEvent(this.props.id));
  }

  updateName(name: string): void {
    this.props.name = name;
    this.props.updatedAt = new Date();
    this.apply(new TenantUpdatedEvent(this.props.id, { name }));
  }

  updateTier(tier: TenantProps['tier']): void {
    this.props.tier = tier;
    this.props.updatedAt = new Date();
    this.apply(new TenantTierChangedEvent(this.props.id, tier));
  }
}

// Domain Events
export class TenantSuspendedEvent {
  constructor(public readonly tenantId: string) {}
}

export class TenantActivatedEvent {
  constructor(public readonly tenantId: string) {}
}

export class TenantUpdatedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly changes: Partial<TenantProps>,
  ) {}
}

export class TenantTierChangedEvent {
  constructor(
    public readonly tenantId: string,
    public readonly newTier: TenantProps['tier'],
  ) {}
}

export class TenantCreatedEvent {
  constructor(public readonly tenantId: string, public readonly props: TenantProps) {}
}
