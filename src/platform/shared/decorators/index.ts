import { SetMetadata } from '@nestjs/common';

export const TENANT_KEY = 'tenant';
export const ROLES_KEY = 'roles';
export const PERMISSIONS_KEY = 'permissions';

/**
 * Decorator to specify required tenant context
 */
export const Tenant = (tenantId?: string) => SetMetadata(TENANT_KEY, tenantId);

/**
 * Decorator to specify required roles
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

/**
 * Decorator to specify required permissions
 */
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

/**
 * Decorator for public endpoints (bypasses auth)
 */
export const Public = () => SetMetadata('isPublic', true);

/**
 * Decorator for API versioning
 */
export const ApiVersion = (version: string) =>
  SetMetadata('apiVersion', version);

/**
 * Decorator for rate limiting
 */
export const RateLimit = (limit: number, ttl: number) =>
  SetMetadata('rateLimit', { limit, ttl });
