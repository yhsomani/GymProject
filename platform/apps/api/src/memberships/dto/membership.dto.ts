import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';

export enum MembershipRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  MEMBER = 'member',
  VIEWER = 'viewer',
}

export enum MembershipStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  SUSPENDED = 'suspended',
  REVOKED = 'revoked',
}

export class CreateMembershipDto {
  @IsString()
  tenantId: string;

  @IsString()
  userId: string;

  @IsEnum(MembershipRole)
  role: MembershipRole;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

export class UpdateMembershipDto {
  @IsOptional()
  @IsEnum(MembershipRole)
  role?: MembershipRole;

  @IsOptional()
  @IsEnum(MembershipStatus)
  status?: MembershipStatus;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

export class InviteMemberDto {
  @IsString()
  email: string;

  @IsEnum(MembershipRole)
  role: MembershipRole;

  @IsOptional()
  @IsString()
  message?: string;
}
