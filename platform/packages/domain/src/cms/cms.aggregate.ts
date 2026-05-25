/**
 * CMS Aggregate Root
 * 
 * Encapsulates all business logic related to content management
 * including page editing, versioning, approval workflows, and publishing.
 */

import { AggregateRoot } from '@nestjs/cqrs';

export type BlockType = 'text' | 'image' | 'video' | 'form' | 'gallery' | 'embed' | 'custom';

export interface CmsBlock {
  id: string;
  type: BlockType;
  data: Record<string, unknown>;
  order: number;
}

export interface CmsRevisionProps {
  id: string;
  pageId: string;
  version: number;
  status: 'draft' | 'pending_review' | 'approved' | 'rejected' | 'published';
  blocks: CmsBlock[];
  seoTitle?: string;
  seoDescription?: string;
  createdBy: string;
  createdAt: Date;
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNotes?: string;
  publishedAt?: Date;
}

export interface CmsPageProps {
  id: string;
  tenantId: string;
  slug: string;
  title: string;
  currentRevisionId?: string;
  publishedRevisionId?: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export class CmsRevisionAggregate extends AggregateRoot {
  constructor(private readonly props: CmsRevisionProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getVersion(): number {
    return this.props.version;
  }

  getStatus(): CmsRevisionProps['status'] {
    return this.props.status;
  }

  submitForReview(): void {
    if (this.props.status === 'draft') {
      this.props.status = 'pending_review';
      this.apply(new RevisionSubmittedForReviewEvent(this.props.id));
    }
  }

  approve(reviewedBy: string, notes?: string): void {
    if (this.props.status === 'pending_review') {
      this.props.status = 'approved';
      this.props.reviewedBy = reviewedBy;
      this.props.reviewedAt = new Date();
      this.props.reviewNotes = notes;
      this.apply(new RevisionApprovedEvent(this.props.id, reviewedBy));
    }
  }

  reject(reviewedBy: string, notes: string): void {
    if (this.props.status === 'pending_review') {
      this.props.status = 'rejected';
      this.props.reviewedBy = reviewedBy;
      this.props.reviewedAt = new Date();
      this.props.reviewNotes = notes;
      this.apply(new RevisionRejectedEvent(this.props.id, reviewedBy, notes));
    }
  }

  publish(): void {
    if (this.props.status === 'approved') {
      this.props.status = 'published';
      this.props.publishedAt = new Date();
      this.apply(new RevisionPublishedEvent(this.props.id));
    }
  }

  getBlocks(): CmsBlock[] {
    return this.props.blocks;
  }
}

export class CmsPageAggregate extends AggregateRoot {
  constructor(private readonly props: CmsPageProps) {
    super();
  }

  getId(): string {
    return this.props.id;
  }

  getSlug(): string {
    return this.props.slug;
  }

  getStatus(): CmsPageProps['status'] {
    return this.props.status;
  }

  getCurrentRevisionId(): string | undefined {
    return this.props.currentRevisionId;
  }

  getPublishedRevisionId(): string | undefined {
    return this.props.publishedRevisionId;
  }

  updateCurrentRevision(revisionId: string): void {
    this.props.currentRevisionId = revisionId;
    this.props.updatedAt = new Date();
    this.apply(new PageRevisionUpdatedEvent(this.props.id, revisionId));
  }

  publishRevision(revisionId: string): void {
    this.props.publishedRevisionId = revisionId;
    this.props.status = 'published';
    this.props.updatedAt = new Date();
    this.apply(new PagePublishedEvent(this.props.id, revisionId));
  }

  archive(): void {
    this.props.status = 'archived';
    this.props.updatedAt = new Date();
    this.apply(new PageArchivedEvent(this.props.id));
  }
}

// Domain Events
export class RevisionCreatedEvent {
  constructor(public readonly revisionId: string, public readonly pageId: string) {}
}

export class RevisionSubmittedForReviewEvent {
  constructor(public readonly revisionId: string) {}
}

export class RevisionApprovedEvent {
  constructor(
    public readonly revisionId: string,
    public readonly reviewedBy: string,
  ) {}
}

export class RevisionRejectedEvent {
  constructor(
    public readonly revisionId: string,
    public readonly reviewedBy: string,
    public readonly notes: string,
  ) {}
}

export class RevisionPublishedEvent {
  constructor(public readonly revisionId: string) {}
}

export class PageRevisionUpdatedEvent {
  constructor(
    public readonly pageId: string,
    public readonly revisionId: string,
  ) {}
}

export class PagePublishedEvent {
  constructor(
    public readonly pageId: string,
    public readonly revisionId: string,
  ) {}
}

export class PageArchivedEvent {
  constructor(public readonly pageId: string) {}
}
