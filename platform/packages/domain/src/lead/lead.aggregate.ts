/**
 * Lead Aggregate Root
 * 
 * Encapsulates all business logic related to lead management
 * including submission, conversion, and lifecycle events.
 */

import { AggregateRoot } from '@nestjs/cqrs';

export interface LeadProps {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  source: 'website' | 'referral' | 'social' | 'walk-in' | 'other';
  notes?: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class LeadAggregate extends AggregateRoot {
  constructor(private readonly props: LeadProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getTenantId(): string {
    return this.props.tenantId;
  }

  getStatus(): LeadProps['status'] {
    return this.props.status;
  }

  getContactInfo(): { email: string; phone?: string } {
    return { email: this.props.email, phone: this.props.phone };
  }

  contact(): void {
    if (this.props.status === 'new') {
      this.props.status = 'contacted';
      this.props.updatedAt = new Date();
      this.apply(new LeadContactedEvent(this.props.id));
    }
  }

  qualify(): void {
    if (['new', 'contacted'].includes(this.props.status)) {
      this.props.status = 'qualified';
      this.props.updatedAt = new Date();
      this.apply(new LeadQualifiedEvent(this.props.id));
    }
  }

  convert(): void {
    if (['new', 'contacted', 'qualified'].includes(this.props.status)) {
      this.props.status = 'converted';
      this.props.updatedAt = new Date();
      this.apply(new LeadConvertedEvent(this.props.id));
    }
  }

  lose(reason: string): void {
    this.props.status = 'lost';
    this.props.updatedAt = new Date();
    this.props.notes = `${this.props.notes || ''}\nLost reason: ${reason}`;
    this.apply(new LeadLostEvent(this.props.id, reason));
  }

  assign(userId: string): void {
    this.props.assignedTo = userId;
    this.props.updatedAt = new Date();
    this.apply(new LeadAssignedEvent(this.props.id, userId));
  }

  updateNotes(notes: string): void {
    this.props.notes = notes;
    this.props.updatedAt = new Date();
    this.apply(new LeadUpdatedEvent(this.props.id, { notes }));
  }
}

// Domain Events
export class LeadContactedEvent {
  constructor(public readonly leadId: string) {}
}

export class LeadQualifiedEvent {
  constructor(public readonly leadId: string) {}
}

export class LeadConvertedEvent {
  constructor(public readonly leadId: string) {}
}

export class LeadLostEvent {
  constructor(
    public readonly leadId: string,
    public readonly reason: string,
  ) {}
}

export class LeadAssignedEvent {
  constructor(
    public readonly leadId: string,
    public readonly userId: string,
  ) {}
}

export class LeadUpdatedEvent {
  constructor(
    public readonly leadId: string,
    public readonly changes: Partial<LeadProps>,
  ) {}
}

export class LeadCreatedEvent {
  constructor(public readonly leadId: string, public readonly props: LeadProps) {}
}
