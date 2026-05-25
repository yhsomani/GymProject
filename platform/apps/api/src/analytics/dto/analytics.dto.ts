import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';

export enum AnalyticsType {
  LEADS = 'leads',
  MEMBERSHIPS = 'memberships',
  CMS = 'cms',
  USERS = 'users',
}

export enum TimeRange {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
}

export class AnalyticsQueryDto {
  @IsOptional()
  @IsEnum(AnalyticsType)
  type?: AnalyticsType;

  @IsOptional()
  @IsEnum(TimeRange)
  timeRange?: TimeRange;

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

export class DashboardMetricsDto {
  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsEnum(TimeRange)
  timeRange?: TimeRange;
}
