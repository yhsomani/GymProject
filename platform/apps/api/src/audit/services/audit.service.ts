import { Injectable } from '@nestjs/common';
import { CreateAuditLogDto, QueryAuditLogDto, AuditAction, AuditStatus } from '../dto/audit.dto';
import { AuditLog } from '../entities/audit-log.entity';

@Injectable()
export class AuditService {
  private auditLogs: Map<string, AuditLog> = new Map();

  async create(dto: CreateAuditLogDto): Promise<AuditLog> {
    const auditLog: AuditLog = {
      id: crypto.randomUUID(),
      tenantId: dto.tenantId,
      userId: dto.userId,
      action: dto.action,
      resource: dto.resource,
      resourceId: dto.resourceId,
      oldValue: dto.oldValue,
      newValue: dto.newValue,
      metadata: dto.metadata,
      status: dto.status,
      ipAddress: dto.ipAddress,
      userAgent: dto.userAgent,
      createdAt: new Date(),
    };

    this.auditLogs.set(auditLog.id, auditLog);
    return auditLog;
  }

  async logAction(
    userId: string,
    action: AuditAction,
    resource: string,
    resourceId: string,
    status: AuditStatus = AuditStatus.SUCCESS,
    options?: {
      tenantId?: string;
      oldValue?: Record<string, any>;
      newValue?: Record<string, any>;
      metadata?: Record<string, any>;
      ipAddress?: string;
      userAgent?: string;
    },
  ): Promise<AuditLog> {
    return this.create({
      userId,
      action,
      resource,
      resourceId,
      status,
      ...options,
    });
  }

  async findAll(query: QueryAuditLogDto): Promise<AuditLog[]> {
    let logs = Array.from(this.auditLogs.values());

    if (query.tenantId) {
      logs = logs.filter(log => log.tenantId === query.tenantId);
    }

    if (query.userId) {
      logs = logs.filter(log => log.userId === query.userId);
    }

    if (query.action) {
      logs = logs.filter(log => log.action === query.action);
    }

    if (query.resource) {
      logs = logs.filter(log => log.resource === query.resource);
    }

    if (query.status) {
      logs = logs.filter(log => log.status === query.status);
    }

    if (query.startDate) {
      logs = logs.filter(log => log.createdAt >= query.startDate!);
    }

    if (query.endDate) {
      logs = logs.filter(log => log.createdAt <= query.endDate!);
    }

    // Sort by createdAt descending
    return logs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async findOne(id: string): Promise<AuditLog> {
    const log = this.auditLogs.get(id);
    if (!log) {
      throw new Error(`Audit log with ID ${id} not found`);
    }
    return log;
  }

  async findByUser(userId: string): Promise<AuditLog[]> {
    return Array.from(this.auditLogs.values()).filter(log => log.userId === userId);
  }

  async findByResource(resource: string, resourceId: string): Promise<AuditLog[]> {
    return Array.from(this.auditLogs.values()).filter(
      log => log.resource === resource && log.resourceId === resourceId,
    );
  }

  async findByTenant(tenantId: string): Promise<AuditLog[]> {
    return Array.from(this.auditLogs.values()).filter(log => log.tenantId === tenantId);
  }

  async deleteOlderThan(days: number): Promise<number> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    let deletedCount = 0;
    for (const [id, log] of this.auditLogs.entries()) {
      if (log.createdAt < cutoffDate) {
        this.auditLogs.delete(id);
        deletedCount++;
      }
    }

    return deletedCount;
  }
}
