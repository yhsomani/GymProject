/**
 * Authorization Package
 * 
 * Policy-based authorization engine using Casbin/OpenFGA patterns
 */

export interface PolicyDefinition {
  id: string;
  name: string;
  description?: string;
  effect: 'allow' | 'deny';
  priority: number;
  conditions: PolicyCondition[];
  resources: string[];
  actions: string[];
  subjects: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PolicyCondition {
  attribute: string;
  operator: 'equals' | 'not_equals' | 'in' | 'not_in' | 'greater_than' | 'less_than';
  value: any;
}

export interface PermissionCheck {
  subject: string;
  action: string;
  resource: string;
  context?: Record<string, any>;
}

export interface PermissionResult {
  allowed: boolean;
  reason?: string;
  matchedPolicy?: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  description?: string;
  permissions: string[];
  inheritedRoles?: string[];
  isSystem: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthorizationEngine {
  checkPermission(check: PermissionCheck): Promise<PermissionResult>;
  getPermissions(subject: string, resource: string): Promise<string[]>;
  getRoles(subject: string): Promise<string[]>;
  assignRole(subject: string, role: string): Promise<void>;
  revokeRole(subject: string, role: string): Promise<void>;
  createPolicy(policy: Partial<PolicyDefinition>): Promise<PolicyDefinition>;
  updatePolicy(id: string, policy: Partial<PolicyDefinition>): Promise<PolicyDefinition>;
  deletePolicy(id: string): Promise<void>;
  getPolicies(filters?: PolicyFilters): Promise<PolicyDefinition[]>;
}

export interface PolicyFilters {
  resource?: string;
  action?: string;
  subject?: string;
  effect?: 'allow' | 'deny';
}

// Built-in roles
export const SYSTEM_ROLES = {
  OWNER: 'owner',
  ADMIN: 'admin',
  MEMBER: 'member',
  VIEWER: 'viewer',
} as const;

// Built-in permissions
export const SYSTEM_PERMISSIONS = {
  // Tenant
  TENANT_READ: 'tenant:read',
  TENANT_WRITE: 'tenant:write',
  TENANT_DELETE: 'tenant:delete',
  
  // Memberships
  MEMBERSHIP_READ: 'membership:read',
  MEMBERSHIP_WRITE: 'membership:write',
  MEMBERSHIP_DELETE: 'membership:delete',
  MEMBERSHIP_INVITE: 'membership:invite',
  
  // Webhooks
  WEBHOOK_READ: 'webhook:read',
  WEBHOOK_WRITE: 'webhook:write',
  WEBHOOK_DELETE: 'webhook:delete',
  WEBHOOK_TEST: 'webhook:test',
  
  // Audit
  AUDIT_READ: 'audit:read',
  AUDIT_EXPORT: 'audit:export',
  AUDIT_CONFIGURE: 'audit:configure',
  
  // Analytics
  ANALYTICS_READ: 'analytics:read',
  ANALYTICS_WRITE: 'analytics:write',
  ANALYTICS_DELETE: 'analytics:delete',
  
  // Settings
  SETTINGS_READ: 'settings:read',
  SETTINGS_WRITE: 'settings:write',
  
  // API Keys
  API_KEY_READ: 'api-key:read',
  API_KEY_WRITE: 'api-key:write',
  API_KEY_DELETE: 'api-key:delete',
} as const;

// Default role permissions mapping
export const DEFAULT_ROLE_PERMISSIONS: Record<string, string[]> = {
  [SYSTEM_ROLES.OWNER]: Object.values(SYSTEM_PERMISSIONS),
  [SYSTEM_ROLES.ADMIN]: [
    SYSTEM_PERMISSIONS.TENANT_READ,
    SYSTEM_PERMISSIONS.TENANT_WRITE,
    SYSTEM_PERMISSIONS.MEMBERSHIP_READ,
    SYSTEM_PERMISSIONS.MEMBERSHIP_WRITE,
    SYSTEM_PERMISSIONS.MEMBERSHIP_INVITE,
    SYSTEM_PERMISSIONS.WEBHOOK_READ,
    SYSTEM_PERMISSIONS.WEBHOOK_WRITE,
    SYSTEM_PERMISSIONS.WEBHOOK_TEST,
    SYSTEM_PERMISSIONS.AUDIT_READ,
    SYSTEM_PERMISSIONS.ANALYTICS_READ,
    SYSTEM_PERMISSIONS.SETTINGS_READ,
    SYSTEM_PERMISSIONS.SETTINGS_WRITE,
    SYSTEM_PERMISSIONS.API_KEY_READ,
    SYSTEM_PERMISSIONS.API_KEY_WRITE,
  ],
  [SYSTEM_ROLES.MEMBER]: [
    SYSTEM_PERMISSIONS.TENANT_READ,
    SYSTEM_PERMISSIONS.MEMBERSHIP_READ,
    SYSTEM_PERMISSIONS.WEBHOOK_READ,
    SYSTEM_PERMISSIONS.ANALYTICS_READ,
    SYSTEM_PERMISSIONS.SETTINGS_READ,
  ],
  [SYSTEM_ROLES.VIEWER]: [
    SYSTEM_PERMISSIONS.TENANT_READ,
    SYSTEM_PERMISSIONS.ANALYTICS_READ,
  ],
};
