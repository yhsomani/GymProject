import { IsString, IsOptional, IsObject, IsDateString } from 'class-validator';

export class CreateAuditLogDto {
  @IsString()
  actorId: string;

  @IsString()
  action: string;

  @IsString()
  resource: string;

  @IsObject()
  diff?: Record<string, any>;

  @IsOptional()
  @IsString()
  ipAddress?: string;

  @IsOptional()
  @IsString()
  tenantId?: string;
}

export class AuditQueryDto {
  @IsOptional()
  @IsString()
  actorId?: string;

  @IsOptional()
  @IsString()
  action?: string;

  @IsOptional()
  @IsString()
  resource?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  tenantId?: string;
}
