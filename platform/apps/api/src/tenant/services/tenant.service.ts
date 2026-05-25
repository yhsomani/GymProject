import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTenantDto, UpdateTenantDto } from '../dto';
import { Tenant } from '../entities/tenant.entity';

@Injectable()
export class TenantService {
  private tenants: Map<string, Tenant> = new Map();

  async create(dto: CreateTenantDto): Promise<Tenant> {
    const tenant: Tenant = {
      id: crypto.randomUUID(),
      name: dto.name,
      slug: dto.slug,
      status: 'active',
      settings: dto.settings || {},
      subscriptionPlan: dto.subscriptionPlan || 'free',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.tenants.set(tenant.id, tenant);
    return tenant;
  }

  async findAll(): Promise<Tenant[]> {
    return Array.from(this.tenants.values());
  }

  async findOne(id: string): Promise<Tenant> {
    const tenant = this.tenants.get(id);
    if (!tenant) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    return tenant;
  }

  async findBySlug(slug: string): Promise<Tenant> {
    const tenant = Array.from(this.tenants.values()).find(t => t.slug === slug);
    if (!tenant) {
      throw new NotFoundException(`Tenant with slug ${slug} not found`);
    }
    return tenant;
  }

  async update(id: string, dto: UpdateTenantDto): Promise<Tenant> {
    const tenant = await this.findOne(id);
    const updated: Tenant = {
      ...tenant,
      name: dto.name ?? tenant.name,
      slug: dto.slug ?? tenant.slug,
      status: dto.status ?? tenant.status,
      settings: dto.settings ?? tenant.settings,
      subscriptionPlan: dto.subscriptionPlan ?? tenant.subscriptionPlan,
      updatedAt: new Date(),
    };
    
    this.tenants.set(id, updated);
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    this.tenants.delete(id);
  }
}
