import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateMembershipDto, UpdateMembershipDto, InviteMemberDto, MembershipRole } from '../dto/membership.dto';
import { Membership } from '../entities/membership.entity';

@Injectable()
export class MembershipsService {
  private memberships: Map<string, Membership> = new Map();

  async create(dto: CreateMembershipDto): Promise<Membership> {
    // Check for duplicate membership
    const existing = Array.from(this.memberships.values()).find(
      m => m.tenantId === dto.tenantId && m.userId === dto.userId && m.status !== 'revoked'
    );

    if (existing) {
      throw new BadRequestException('User already has an active membership in this tenant');
    }

    const membership: Membership = {
      id: crypto.randomUUID(),
      tenantId: dto.tenantId,
      userId: dto.userId,
      role: dto.role,
      status: 'active',
      metadata: dto.metadata,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.memberships.set(membership.id, membership);
    return membership;
  }

  async invite(dto: InviteMemberDto, tenantId: string): Promise<Membership> {
    // In a real implementation, this would send an email invitation
    const membership: Membership = {
      id: crypto.randomUUID(),
      tenantId,
      userId: `pending-${dto.email}`, // Placeholder until user accepts
      role: dto.role,
      status: 'pending',
      invitedAt: new Date(),
      metadata: { email: dto.email, inviteMessage: dto.message },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.memberships.set(membership.id, membership);
    return membership;
  }

  async findAllByTenant(tenantId: string): Promise<Membership[]> {
    return Array.from(this.memberships.values()).filter(m => m.tenantId === tenantId);
  }

  async findAllByUser(userId: string): Promise<Membership[]> {
    return Array.from(this.memberships.values()).filter(m => m.userId === userId);
  }

  async findOne(id: string): Promise<Membership> {
    const membership = this.memberships.get(id);
    if (!membership) {
      throw new NotFoundException(`Membership with ID ${id} not found`);
    }
    return membership;
  }

  async update(id: string, dto: UpdateMembershipDto): Promise<Membership> {
    const membership = await this.findOne(id);
    
    const updated: Membership = {
      ...membership,
      role: dto.role ?? membership.role,
      status: dto.status ?? membership.status,
      metadata: dto.metadata ?? membership.metadata,
      updatedAt: new Date(),
    };

    // Set joinedAt if status changes from pending to active
    if (membership.status === 'pending' && updated.status === 'active' && !updated.joinedAt) {
      updated.joinedAt = new Date();
    }

    this.memberships.set(id, updated);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const membership = await this.findOne(id);
    // Soft delete by setting status to revoked
    membership.status = 'revoked';
    membership.updatedAt = new Date();
    this.memberships.set(id, membership);
  }

  async hardDelete(id: string): Promise<void> {
    await this.findOne(id);
    this.memberships.delete(id);
  }
}
