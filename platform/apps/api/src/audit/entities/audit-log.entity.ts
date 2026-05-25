import { AuditAction, AuditStatus } from '../dto/audit.dto';

export interface AuditLog {
  id: string;
  tenantId?: string;
  userId: string;
  action: AuditAction;
  resource: string;
  resourceId: string;
  oldValue?: Record<string, any>;
  newValue?: Record<string, any>;
  metadata?: Record<string, any>;
  status: AuditStatus;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}
