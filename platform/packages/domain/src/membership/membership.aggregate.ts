/**
 * Membership Aggregate Root
 * 
 * Encapsulates all business logic related to membership management
 * including plan enrollment, status changes, and billing events.
 */

import { AggregateRoot } from '@nestjs/cqrs';

export type MembershipStatus = 'active' | 'paused' | 'cancelled' | 'expired' | 'pending';
export type MembershipTier = 'basic' | 'standard' | 'premium' | 'enterprise';

export interface MembershipProps {
  id: string;
  tenantId: string;
  userId: string;
  planId: string;
  tier: MembershipTier;
  status: MembershipStatus;
  startDate: Date;
  endDate?: Date;
  cancelledAt?: Date;
  pausedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class MembershipAggregate extends AggregateRoot {
  constructor(private readonly props: MembershipProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getUserId(): string {
    return this.props.userId;
  }

  getTenantId(): string {
    return this.props.tenantId;
  }

  getStatus(): MembershipStatus {
    return this.props.status;
  }

  isActive(): boolean {
    return this.props.status === 'active';
  }

  pause(): void {
    if (this.props.status !== 'active') {
      throw new Error('Can only pause an active membership');
    }
    this.props.status = 'paused';
    this.props.pausedAt = new Date();
    this.props.updatedAt = new Date();
    this.apply(new MembershipPausedEvent(this.props.id));
  }

  resume(): void {
    if (this.props.status !== 'paused') {
      throw new Error('Can only resume a paused membership');
    }
    this.props.status = 'active';
    this.props.updatedAt = new Date();
    this.apply(new MembershipResumedEvent(this.props.id));
  }

  cancel(reason?: string): void {
    if (['cancelled', 'expired'].includes(this.props.status)) {
      throw new Error('Membership already cancelled or expired');
    }
    this.props.status = 'cancelled';
    this.props.cancelledAt = new Date();
    this.props.updatedAt = new Date();
    this.apply(new MembershipCancelledEvent(this.props.id, reason));
  }

  renew(endDate: Date): void {
    this.props.endDate = endDate;
    this.props.status = 'active';
    this.props.updatedAt = new Date();
    this.apply(new MembershipRenewedEvent(this.props.id, endDate));
  }

  upgradeTier(newTier: MembershipTier): void {
    this.props.tier = newTier;
    this.props.updatedAt = new Date();
    this.apply(new MembershipTierUpgradedEvent(this.props.id, newTier));
  }
}

// Domain Events
export class MembershipCreatedEvent {
  constructor(public readonly membershipId: string, public readonly props: MembershipProps) {}
}

export class MembershipPausedEvent {
  constructor(public readonly membershipId: string) {}
}

export class MembershipResumedEvent {
  constructor(public readonly membershipId: string) {}
}

export class MembershipCancelledEvent {
  constructor(
    public readonly membershipId: string,
    public readonly reason?: string,
  ) {}
}

export class MembershipRenewedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly endDate: Date,
  ) {}
}

export class MembershipTierUpgradedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly newTier: MembershipTier,
  ) {}
}

export class MembershipExpiredEvent {
  constructor(public readonly membershipId: string) {}
}
