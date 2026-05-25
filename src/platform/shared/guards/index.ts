import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TENANT_KEY, ROLES_KEY, PERMISSIONS_KEY } from '../decorators';

export interface TenantContext {
  id: string;
  name: string;
  slug: string;
  status: 'active' | 'suspended' | 'inactive';
  plan: 'free' | 'pro' | 'enterprise';
}

export interface UserContext {
  id: string;
  email: string;
  roles: string[];
  permissions: string[];
  tenantId?: string;
}

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const requiredTenant = this.reflector.get<string>(
      TENANT_KEY,
      context.getHandler(),
    );

    // Extract tenant from various sources
    const tenantFromHeader = request.headers['x-tenant-id'];
    const tenantFromSubdomain = this.extractSubdomain(request);
    const tenantFromJwt = request.user?.tenantId;

    const tenantId = requiredTenant || tenantFromHeader || tenantFromSubdomain || tenantFromJwt;

    if (!tenantId) {
      throw new UnauthorizedException('Tenant context required');
    }

    // Validate tenant status (in real implementation, check against database/cache)
    const tenant = await this.validateTenant(tenantId);
    
    if (tenant.status !== 'active') {
      throw new ForbiddenException('Tenant is not active');
    }

    // Attach tenant context to request
    request.tenant = tenant;
    request.tenantId = tenant.id;

    return true;
  }

  private extractSubdomain(request: any): string | null {
    const host = request.headers.host || request.headers[':authority'];
    if (!host) return null;
    
    const parts = host.split('.');
    if (parts.length > 2) {
      return parts[0];
    }
    return null;
  }

  private async validateTenant(tenantId: string): Promise<TenantContext> {
    // TODO: Implement actual tenant validation with database lookup
    // For now, return a mock tenant context
    return {
      id: tenantId,
      name: 'Default Tenant',
      slug: 'default',
      status: 'active',
      plan: 'pro',
    };
  }
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<string[]>(
      ROLES_KEY,
      context.getHandler(),
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user: UserContext = request.user;

    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    const hasRole = user.roles.some((role) => requiredRoles.includes(role));

    if (!hasRole) {
      throw new ForbiddenException(
        `Required roles: ${requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get<string[]>(
      PERMISSIONS_KEY,
      context.getHandler(),
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user: UserContext = request.user;

    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    const hasPermission = requiredPermissions.every((permission) =>
      user.permissions.includes(permission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Required permissions: ${requiredPermissions.join(', ')}`,
      );
    }

    return true;
  }
}
