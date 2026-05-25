/**
 * CMS Domain Events
 */

export class PageCreatedEvent {
  constructor(
    public readonly pageId: string,
    public readonly tenantId: string,
    public readonly slug: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class PagePublishedEvent {
  constructor(
    public readonly pageId: string,
    public readonly revisionId: string,
    public readonly tenantId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class RevisionCreatedEvent {
  constructor(
    public readonly revisionId: string,
    public readonly pageId: string,
    public readonly version: number,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class RevisionSubmittedForReviewEvent {
  constructor(
    public readonly revisionId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class RevisionApprovedEvent {
  constructor(
    public readonly revisionId: string,
    public readonly approvedBy: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class RevisionRejectedEvent {
  constructor(
    public readonly revisionId: string,
    public readonly rejectedBy: string,
    public readonly reason: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}

export class PageArchivedEvent {
  constructor(
    public readonly pageId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
