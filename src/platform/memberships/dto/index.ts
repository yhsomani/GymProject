import { IsString, IsEmail, IsOptional, IsEnum, IsArray, IsBoolean } from 'class-validator';

export class CreateMembershipDto {
  @IsString()
  tenantId: string;

  @IsString()
  userId: string;

  @IsEnum(['owner', 'admin', 'member', 'viewer'])
  role: 'owner' | 'admin' | 'member' | 'viewer';

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissions?: string[];
}

export class UpdateMembershipDto {
  @IsEnum(['owner', 'admin', 'member', 'viewer'])
  @IsOptional()
  role?: 'owner' | 'admin' | 'member' | 'viewer';

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissions?: string[];

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class InviteMemberDto {
  @IsEmail()
  email: string;

  @IsEnum(['admin', 'member', 'viewer'])
  role: 'admin' | 'member' | 'viewer';

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissions?: string[];

  @IsString()
  @IsOptional()
  message?: string;
}

export class AcceptInvitationDto {
  @IsString()
  token: string;
}

export class MembershipQueryDto {
  @IsString()
  @IsOptional()
  search?: string;

  @IsEnum(['owner', 'admin', 'member', 'viewer'])
  @IsOptional()
  role?: 'owner' | 'admin' | 'member' | 'viewer';

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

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
