export class Membership {
  id: string;
  tenantId: string;
  userId: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  permissions: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class MembershipInvitation {
  id: string;
  tenantId: string;
  email: string;
  role: 'admin' | 'member' | 'viewer';
  permissions: string[];
  token: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  expiresAt: Date;
  acceptedAt?: Date;
  declinedAt?: Date;
  invitedBy: string;
  message?: string;
  createdAt: Date;
}

export class MembershipAuditLog {
  id: string;
  membershipId: string;
  action: 'created' | 'updated' | 'deleted' | 'invited' | 'accepted' | 'declined';
  performedBy: string;
  previousValue?: any;
  newValue?: any;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
}
