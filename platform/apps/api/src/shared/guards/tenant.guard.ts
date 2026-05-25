import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    
    // Extract tenant ID from header, subdomain, or JWT
    const tenantId = 
      request.headers['x-tenant-id'] ||
      request.subdomains?.[0] ||
      request.user?.tenantId;

    if (!tenantId) {
      return false;
    }

    request.tenantId = tenantId;
    return true;
  }
}
