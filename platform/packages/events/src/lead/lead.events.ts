/**
 * Lead Domain Events
 */

export class LeadSubmittedEvent {
  constructor(
    public readonly leadId: string,
    public readonly tenantId: string,
    public readonly source: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class LeadContactedEvent {
  constructor(
    public readonly leadId: string,
    public readonly contactedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class LeadQualifiedEvent {
  constructor(
    public readonly leadId: string,
    public readonly qualifiedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class LeadConvertedEvent {
  constructor(
    public readonly leadId: string,
    public readonly convertedBy: string,
    public readonly membershipId?: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class LeadAssignedEvent {
  constructor(
    public readonly leadId: string,
    public readonly assignedTo: string,
    public readonly assignedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class LeadLostEvent {
  constructor(
    public readonly leadId: string,
    public readonly reason: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
