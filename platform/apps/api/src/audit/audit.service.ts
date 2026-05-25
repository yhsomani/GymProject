import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAuditLogDto, AuditQueryDto } from './dto/audit.dto';
import * as crypto from 'crypto';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAuditLogDto) {
    // Generate cryptographic hash for integrity verification
    const dataToHash = JSON.stringify({
      actorId: dto.actorId,
      action: dto.action,
      resource: dto.resource,
      diff: dto.diff,
      timestamp: new Date().toISOString(),
    });
    const hash = crypto.createHash('sha256').update(dataToHash).digest('hex');

    return this.prisma.auditLog.create({
      data: {
        actorId: dto.actorId,
        action: dto.action,
        resource: dto.resource,
        diff: dto.diff || {},
        ipAddress: dto.ipAddress,
        tenantId: dto.tenantId,
        hash,
        previousHash: await this.getLastHash(),
      },
    });
  }

  private async getLastHash(): Promise<string | null> {
    const lastLog = await this.prisma.auditLog.findFirst({
      orderBy: { timestamp: 'desc' },
      select: { hash: true },
    });
    return lastLog?.hash || null;
  }

  async findAll(query: AuditQueryDto) {
    const where: any = {};

    if (query.actorId) where.actorId = query.actorId;
    if (query.action) where.action = query.action;
    if (query.resource) where.resource = query.resource;
    if (query.tenantId) where.tenantId = query.tenantId;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = new Date(query.startDate);
      if (query.endDate) where.timestamp.lte = new Date(query.endDate);
    }

    return this.prisma.auditLog.findMany({
      where,
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  }

  async findOne(id: string) {
    const log = await this.prisma.auditLog.findUnique({
      where: { id },
    });
    if (!log) {
      throw new NotFoundException(`Audit log with ID ${id} not found`);
    }
    return log;
  }

  async findByResource(resource: string, query: AuditQueryDto) {
    const where: any = { resource };

    if (query.actorId) where.actorId = query.actorId;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = new Date(query.startDate);
      if (query.endDate) where.timestamp.lte = new Date(query.endDate);
    }

    return this.prisma.auditLog.findMany({
      where,
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  }

  async findByActor(actorId: string, query: AuditQueryDto) {
    const where: any = { actorId };

    if (query.resource) where.resource = query.resource;
    if (query.action) where.action = query.action;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = new Date(query.startDate);
      if (query.endDate) where.timestamp.lte = new Date(query.endDate);
    }

    return this.prisma.auditLog.findMany({
      where,
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  }

  async verifyIntegrity(id: string) {
    const log = await this.findOne(id);
    
    // Verify current log hash
    const dataToHash = JSON.stringify({
      actorId: log.actorId,
      action: log.action,
      resource: log.resource,
      diff: log.diff,
      timestamp: log.timestamp.toISOString(),
    });
    const computedHash = crypto.createHash('sha256').update(dataToHash).digest('hex');
    
    const isValid = computedHash === log.hash;
    
    // Verify chain integrity (previous hash linkage)
    let chainValid = true;
    if (log.previousHash) {
      const previousLog = await this.prisma.auditLog.findFirst({
        where: { hash: log.previousHash },
      });
      chainValid = !!previousLog;
    }

    return {
      id: log.id,
      hashValid: isValid,
      chainValid,
      overallValid: isValid && chainValid,
    };
  }

  async getStats(tenantId?: string) {
    const where: any = {};
    if (tenantId) where.tenantId = tenantId;

    const total = await this.prisma.auditLog.count({ where });
    
    const byAction = await this.prisma.auditLog.groupBy({
      by: ['action'],
      where,
      _count: true,
    });

    const byResource = await this.prisma.auditLog.groupBy({
      by: ['resource'],
      where,
      _count: true,
    });

    return { total, byAction, byResource };
  }
}
