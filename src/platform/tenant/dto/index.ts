import { IsString, IsEmail, IsOptional, IsEnum, IsBoolean, MinLength, MaxLength } from 'class-validator';

export class CreateTenantDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  slug: string;

  @IsEmail()
  adminEmail: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['free', 'pro', 'enterprise'])
  @IsOptional()
  plan?: 'free' | 'pro' | 'enterprise';

  @IsString()
  @IsOptional()
  timezone?: string;

  @IsString()
  @IsOptional()
  currency?: string;
}

export class UpdateTenantDto {
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(50)
  slug?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['free', 'pro', 'enterprise'])
  @IsOptional()
  plan?: 'free' | 'pro' | 'enterprise';

  @IsString()
  @IsOptional()
  timezone?: string;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsEnum(['active', 'suspended', 'inactive'])
  @IsOptional()
  status?: 'active' | 'suspended' | 'inactive';
}

export class TenantQueryDto {
  @IsString()
  @IsOptional()
  search?: string;

  @IsEnum(['active', 'suspended', 'inactive'])
  @IsOptional()
  status?: 'active' | 'suspended' | 'inactive';

  @IsEnum(['free', 'pro', 'enterprise'])
  @IsOptional()
  plan?: 'free' | 'pro' | 'enterprise';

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
