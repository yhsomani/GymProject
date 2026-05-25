import { IsString, IsEnum, IsOptional, IsObject, IsDate } from 'class-validator';

export enum AuditAction {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LOGIN = 'login',
  LOGOUT = 'logout',
  PERMISSION_CHANGE = 'permission_change',
  ROLE_CHANGE = 'role_change',
  SETTINGS_CHANGE = 'settings_change',
  EXPORT = 'export',
  IMPORT = 'import',
}

export enum AuditStatus {
  SUCCESS = 'success',
  FAILURE = 'failure',
}

export class CreateAuditLogDto {
  @IsString()
  tenantId?: string;

  @IsString()
  userId: string;

  @IsEnum(AuditAction)
  action: AuditAction;

  @IsString()
  resource: string;

  @IsString()
  resourceId: string;

  @IsOptional()
  @IsObject()
  oldValue?: Record<string, any>;

  @IsOptional()
  @IsObject()
  newValue?: Record<string, any>;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @IsEnum(AuditStatus)
  status: AuditStatus;

  @IsOptional()
  @IsString()
  ipAddress?: string;

  @IsOptional()
  @IsString()
  userAgent?: string;
}

export class QueryAuditLogDto {
  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsEnum(AuditAction)
  action?: AuditAction;

  @IsOptional()
  @IsString()
  resource?: string;

  @IsOptional()
  @IsDate()
  startDate?: Date;

  @IsOptional()
  @IsDate()
  endDate?: Date;

  @IsOptional()
  @IsEnum(AuditStatus)
  status?: AuditStatus;
}
