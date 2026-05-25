export class AuditLog {
  id: string;
  tenantId: string;
  action: string;
  resource: string;
  resourceId?: string;
  userId: string;
  userEmail: string;
  userName: string;
  previousValue?: any;
  newValue?: any;
  metadata: {
    ipAddress?: string;
    userAgent?: string;
    requestId?: string;
    [key: string]: any;
  };
  timestamp: Date;
}

export class AuditLogExport {
  id: string;
  tenantId: string;
  format: 'json' | 'csv' | 'pdf';
  filters: AuditQueryFilters;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  fileUrl?: string;
  expiresAt?: Date;
  createdAt: Date;
  completedAt?: Date;
}

export interface AuditQueryFilters {
  actions?: string[];
  resources?: string[];
  userIds?: string[];
  startDate?: Date;
  endDate?: Date;
}

export class AuditRetention {
  tenantId: string;
  retentionDays: number;
  autoDelete: boolean;
  archiveEnabled: boolean;
  archiveLocation?: string;
  updatedAt: Date;
}
