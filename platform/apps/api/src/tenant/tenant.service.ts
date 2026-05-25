import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTenantDto, UpdateTenantDto } from './dto/tenant.dto';

@Injectable()
export class TenantService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTenantDto) {
    return this.prisma.tenant.create({
      data: {
        name: dto.name,
        domain: dto.domain,
        status: dto.status || 'active',
      },
    });
  }

  async findAll() {
    return this.prisma.tenant.findMany({
      include: {
        users: { select: { id: true, email: true, role: true } },
        cmsPages: { select: { id: true, slug: true, isPublished: true } },
        leads: { select: { id: true, firstName: true, lastName: true, status: true } },
        auditLogs: { select: { id: true, action: true, timestamp: true } },
      },
    });
  }

  async findOne(id: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id },
      include: {
        users: { select: { id: true, email: true, role: true } },
        cmsPages: { select: { id: true, slug: true, isPublished: true } },
        leads: { select: { id: true, firstName: true, lastName: true, status: true } },
        auditLogs: { select: { id: true, action: true, timestamp: true } },
      },
    });
    if (!tenant) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    return tenant;
  }

  async update(id: string, dto: UpdateTenantDto) {
    const existing = await this.prisma.tenant.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    return this.prisma.tenant.update({
      where: { id },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.domain && { domain: dto.domain }),
        ...(dto.status && { status: dto.status }),
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.tenant.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    // Soft delete by setting status to deleted
    return this.prisma.tenant.update({
      where: { id },
      data: { status: 'deleted' },
    });
  }
}
