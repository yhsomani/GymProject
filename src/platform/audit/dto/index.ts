import { IsString, IsOptional, IsEnum, IsObject, IsArray } from 'class-validator';

export class AuditQueryDto {
  @IsString()
  @IsOptional()
  action?: string;

  @IsString()
  @IsOptional()
  resource?: string;

  @IsString()
  @IsOptional()
  userId?: string;

  @IsString()
  @IsOptional()
  startDate?: string;

  @IsString()
  @IsOptional()
  endDate?: string;

  @IsString()
  @IsOptional()
  sortBy?: string;

  @IsEnum(['asc', 'desc'])
  @IsOptional()
  sortOrder?: 'asc' | 'desc';

  @IsString()
  @IsOptional()
  page?: string;

  @IsString()
  @IsOptional()
  limit?: string;
}

export class CreateAuditLogDto {
  @IsString()
  action: string;

  @IsString()
  resource: string;

  @IsString()
  resourceId?: string;

  @IsObject()
  @IsOptional()
  previousValue?: any;

  @IsObject()
  @IsOptional()
  newValue?: any;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}
