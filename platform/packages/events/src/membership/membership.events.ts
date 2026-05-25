/**
 * Membership Domain Events
 */

export class MembershipCreatedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly tenantId: string,
    public readonly userId: string,
    public readonly planId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipActivatedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipPausedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly pausedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipResumedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly resumedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipCancelledEvent {
  constructor(
    public readonly membershipId: string,
    public readonly cancelledBy: string,
    public readonly reason: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipRenewedEvent {
  constructor(
    public readonly membershipId: string,
    public readonly newEndDate: Date,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class MembershipExpiredEvent {
  constructor(
    public readonly membershipId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
