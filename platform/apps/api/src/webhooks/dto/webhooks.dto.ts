import { IsString, IsUrl, IsOptional, IsBoolean, IsObject } from 'class-validator';

export class CreateWebhookDto {
  @IsString()
  name: string;

  @IsUrl()
  url: string;

  @IsString()
  event: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsObject()
  headers?: Record<string, string>;

  @IsOptional()
  @IsString()
  secret?: string;
}

export class UpdateWebhookDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsOptional()
  @IsString()
  event?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsObject()
  headers?: Record<string, string>;
}

export class WebhookPayloadDto {
  @IsString()
  event: string;

  @IsObject()
  data: Record<string, any>;

  @IsString()
  tenantId: string;

  @IsOptional()
  @IsString()
  webhookId?: string;
}
