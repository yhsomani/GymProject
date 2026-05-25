import { IsString, IsEnum, IsOptional, IsObject, IsBoolean, IsArray } from 'class-validator';

export enum WebhookEvent {
  USER_CREATED = 'user.created',
  USER_UPDATED = 'user.updated',
  USER_DELETED = 'user.deleted',
  TENANT_CREATED = 'tenant.created',
  TENANT_UPDATED = 'tenant.updated',
  MEMBERSHIP_CREATED = 'membership.created',
  MEMBERSHIP_UPDATED = 'membership.updated',
  CONTENT_PUBLISHED = 'content.published',
  CONTENT_UPDATED = 'content.updated',
  PAYMENT_COMPLETED = 'payment.completed',
  PAYMENT_FAILED = 'payment.failed',
}

export class CreateWebhookDto {
  @IsString()
  tenantId: string;

  @IsString()
  url: string;

  @IsArray()
  @IsEnum(WebhookEvent, { each: true })
  events: WebhookEvent[];

  @IsOptional()
  @IsString()
  secret?: string;

  @IsOptional()
  @IsObject()
  headers?: Record<string, string>;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class UpdateWebhookDto {
  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(WebhookEvent, { each: true })
  events?: WebhookEvent[];

  @IsOptional()
  @IsString()
  secret?: string;

  @IsOptional()
  @IsObject()
  headers?: Record<string, string>;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class TestWebhookDto {
  @IsEnum(WebhookEvent)
  event: WebhookEvent;

  @IsOptional()
  @IsObject()
  payload?: Record<string, any>;
}
