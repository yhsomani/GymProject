import { Injectable, CanActivate, ExecutionContext, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class MembershipGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      return false;
    }

    // Allow admins and owners to pass
    if (user.roles?.includes('admin') || user.roles?.includes('owner')) {
      return true;
    }

    // Check membership for specific tenant
    const tenantId = request.params.tenantId || request.body.tenantId;
    if (tenantId && user.memberships) {
      const hasMembership = user.memberships.some(
        (m: any) => m.tenantId === tenantId && m.status === 'active'
      );
      return hasMembership;
    }

    return true;
  }
}
