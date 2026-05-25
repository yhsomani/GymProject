/**
 * Domain Aggregates
 * 
 * This package contains Domain-Driven Design (DDD) aggregates
 * that represent the core business entities of the platform.
 */

// Tenant Aggregate
export interface TenantAggregate {
  id: string;
  name: string;
  slug: string;
  status: TenantStatus;
  plan: TenantPlan;
  settings: TenantSettings;
  createdAt: Date;
  updatedAt: Date;
  
  // Business methods
  activate(): void;
  suspend(): void;
  updatePlan(plan: TenantPlan): void;
  updateSettings(settings: Partial<TenantSettings>): void;
}

export type TenantStatus = 'active' | 'suspended' | 'inactive';
export type TenantPlan = 'free' | 'pro' | 'enterprise';

export interface TenantSettings {
  branding?: BrandingSettings;
  features?: FeatureSettings;
  limits?: LimitSettings;
}

export interface BrandingSettings {
  logoUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface FeatureSettings {
  analytics?: boolean;
  webhooks?: boolean;
  auditLog?: boolean;
  customDomain?: boolean;
}

export interface LimitSettings {
  maxUsers?: number;
  maxStorage?: number;
  maxApiCalls?: number;
}

// User Aggregate
export interface UserAggregate {
  id: string;
  email: string;
  name: string;
  status: UserStatus;
  roles: string[];
  permissions: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  
  // Business methods
  assignRole(role: string): void;
  revokeRole(role: string): void;
  grantPermission(permission: string): void;
  revokePermission(permission: string): void;
}

export type UserStatus = 'active' | 'inactive' | 'banned';

// Membership Aggregate
export interface MembershipAggregate {
  id: string;
  tenantId: string;
  userId: string;
  role: MembershipRole;
  permissions: string[];
  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
  
  // Business methods
  updateRole(role: MembershipRole): void;
  addPermissions(permissions: string[]): void;
  removePermissions(permissions: string[]): void;
  activate(): void;
  deactivate(): void;
}

export type MembershipRole = 'owner' | 'admin' | 'member' | 'viewer';
export type MembershipStatus = 'active' | 'inactive' | 'pending';

// Webhook Aggregate
export interface WebhookAggregate {
  id: string;
  tenantId: string;
  url: string;
  events: string[];
  secret: string;
  status: WebhookStatus;
  headers?: Record<string, string>;
  
  // Business methods
  enable(): void;
  disable(): void;
  rotateSecret(): string;
  updateEvents(events: string[]): void;
}

export type WebhookStatus = 'active' | 'inactive';

// Audit Log Aggregate
export interface AuditLogAggregate {
  id: string;
  tenantId: string;
  action: string;
  resource: string;
  resourceId?: string;
  actor: AuditActor;
  previousValue?: any;
  newValue?: any;
  metadata: Record<string, any>;
  timestamp: Date;
}

export interface AuditActor {
  userId: string;
  email: string;
  name: string;
  ipAddress?: string;
  userAgent?: string;
}
