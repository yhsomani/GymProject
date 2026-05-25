/**
 * Authorization Model Types
 * 
 * Defines the structure for policy-based access control (PBAC)
 * compatible with Casbin/OpenFGA policy engines.
 */

export type Effect = 'allow' | 'deny';

export interface Policy {
  id: string;
  name: string;
  description?: string;
  effect: Effect;
  actions: string[];
  resources: string[];
  subjects: string[];
  conditions?: Condition[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Condition {
  attribute: string;
  operator: 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'in' | 'contains' | 'startsWith' | 'endsWith';
  value: unknown;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: string[];
  inheritedRoles?: string[];
  isSystem: boolean;
  createdAt: Date;
}

export interface Subject {
  id: string;
  type: 'user' | 'group' | 'service';
  attributes: Record<string, unknown>;
  roles: string[];
}

export interface Resource {
  id: string;
  type: string;
  tenantId: string;
  attributes: Record<string, unknown>;
  owner?: string;
}

export interface AuthorizationRequest {
  subject: Subject;
  action: string;
  resource: Resource;
  context?: Record<string, unknown>;
}

export interface AuthorizationResult {
  allowed: boolean;
  reason?: string;
  matchedPolicies?: string[];
}
