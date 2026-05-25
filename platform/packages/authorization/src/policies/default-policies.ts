/**
 * Default Policy Definitions
 * 
 * Pre-defined policies for common access control scenarios.
 */

import { Policy, Role } from '../model/types';

export const DEFAULT_ROLES: Role[] = [
  {
    id: 'superadmin',
    name: 'Super Admin',
    description: 'Full platform access across all tenants',
    permissions: ['*:*:*'],
    isSystem: true,
    createdAt: new Date(),
  },
  {
    id: 'tenant_owner',
    name: 'Tenant Owner',
    description: 'Full access within tenant scope',
    permissions: [
      'tenant:read:own',
      'tenant:write:own',
      'memberships:*:own',
      'cms:*:own',
      'leads:*:own',
      'analytics:read:own',
      'webhooks:*:own',
      'audit:read:own',
    ],
    isSystem: true,
    createdAt: new Date(),
  },
  {
    id: 'tenant_admin',
    name: 'Tenant Admin',
    description: 'Administrative access within tenant',
    permissions: [
      'memberships:*:own',
      'cms:*:own',
      'leads:*:own',
      'analytics:read:own',
    ],
    inheritedRoles: [],
    isSystem: true,
    createdAt: new Date(),
  },
  {
    id: 'gym_manager',
    name: 'Gym Manager',
    description: 'Manage leads and daily operations',
    permissions: [
      'leads:*:own',
      'memberships:read:own',
      'analytics:read:own',
    ],
    isSystem: true,
    createdAt: new Date(),
  },
  {
    id: 'cms_editor',
    name: 'CMS Editor',
    description: 'Edit and publish content',
    permissions: [
      'cms:read:own',
      'cms:write:own',
      'cms:publish:own',
    ],
    isSystem: true,
    createdAt: new Date(),
  },
  {
    id: 'viewer',
    name: 'Viewer',
    description: 'Read-only access',
    permissions: [
      'analytics:read:own',
      'leads:read:own',
      'memberships:read:own',
    ],
    isSystem: true,
    createdAt: new Date(),
  },
];

export const DEFAULT_POLICIES: Policy[] = [
  {
    id: 'allow-own-resource',
    name: 'Allow Own Resource Access',
    effect: 'allow',
    subjects: ['*'],
    actions: ['read', 'write'],
    resources: ['*:*:own'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'deny-cross-tenant',
    name: 'Deny Cross-Tenant Access',
    effect: 'deny',
    subjects: ['*'],
    actions: ['*'],
    resources: ['*:*:*'],
    conditions: [
      {
        attribute: 'resource.tenantId',
        operator: 'neq',
        value: '${subject.tenantId}',
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
