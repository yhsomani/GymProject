import { IsString, IsOptional, IsEnum, IsObject, IsNumber } from 'class-validator';

export class AnalyticsQueryDto {
  @IsString()
  @IsOptional()
  metric?: string;

  @IsString()
  @IsOptional()
  startDate?: string;

  @IsString()
  @IsOptional()
  endDate?: string;

  @IsEnum(['hour', 'day', 'week', 'month'])
  @IsOptional()
  granularity?: 'hour' | 'day' | 'week' | 'month';

  @IsString()
  @IsOptional()
  groupBy?: string;

  @IsString()
  @IsOptional()
  filter?: string;

  @IsString()
  @IsOptional()
  sortBy?: string;

  @IsEnum(['asc', 'desc'])
  @IsOptional()
  sortOrder?: 'asc' | 'desc';

  @IsNumber()
  @IsOptional()
  limit?: number;
}

export class DashboardConfigDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsArray()
  @IsObject({ each: true })
  @IsOptional()
  widgets?: any[];

  @IsEnum(['private', 'shared', 'public'])
  @IsOptional()
  visibility?: 'private' | 'shared' | 'public';
}
