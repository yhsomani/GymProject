import { MembershipRole, MembershipStatus } from '../dto/membership.dto';

export interface Membership {
  id: string;
  tenantId: string;
  userId: string;
  role: MembershipRole;
  status: MembershipStatus;
  invitedAt?: Date;
  joinedAt?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
