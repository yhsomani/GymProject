export class Tenant {
  id: string;
  name: string;
  slug: string;
  description?: string;
  adminEmail: string;
  status: 'active' | 'suspended' | 'inactive';
  plan: 'free' | 'pro' | 'enterprise';
  timezone: string;
  currency: string;
  settings: TenantSettings;
  subscription?: Subscription;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class TenantSettings {
  branding?: {
    logoUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  features?: {
    analytics?: boolean;
    webhooks?: boolean;
    auditLog?: boolean;
    customDomain?: boolean;
  };
  limits?: {
    maxUsers?: number;
    maxStorage?: number;
    maxApiCalls?: number;
  };
}

export class Subscription {
  id: string;
  tenantId: string;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd?: boolean;
  trialEnd?: Date;
}

export class TenantMember {
  id: string;
  tenantId: string;
  userId: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  permissions: string[];
  invitedAt: Date;
  joinedAt?: Date;
  invitedBy: string;
}

export class TenantInvitation {
  id: string;
  tenantId: string;
  email: string;
  role: 'admin' | 'member' | 'viewer';
  permissions: string[];
  token: string;
  expiresAt: Date;
  acceptedAt?: Date;
  invitedBy: string;
}
