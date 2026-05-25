import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMembershipPlanDto, UpdateMembershipPlanDto, CreateMemberDto, UpdateMemberDto } from './dto/memberships.dto';

@Injectable()
export class MembershipsService {
  constructor(private prisma: PrismaService) {}

  // Membership Plans
  async createPlan(dto: CreateMembershipPlanDto) {
    return this.prisma.membershipPlan.create({
      data: {
        name: dto.name,
        description: dto.description,
        price: dto.price,
        billingCycle: dto.billingCycle,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async findAllPlans() {
    return this.prisma.membershipPlan.findMany({
      where: { isDeleted: false },
      include: {
        members: {
          select: {
            id: true,
            status: true,
            startDate: true,
            endDate: true,
            user: { select: { id: true, email: true } },
          },
        },
      },
    });
  }

  async findPlan(id: string) {
    const plan = await this.prisma.membershipPlan.findUnique({
      where: { id },
      include: {
        members: {
          select: {
            id: true,
            status: true,
            startDate: true,
            endDate: true,
            user: { select: { id: true, email: true } },
          },
        },
      },
    });
    if (!plan) {
      throw new NotFoundException(`Membership plan with ID ${id} not found`);
    }
    return plan;
  }

  async updatePlan(id: string, dto: UpdateMembershipPlanDto) {
    const existing = await this.prisma.membershipPlan.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Membership plan with ID ${id} not found`);
    }
    return this.prisma.membershipPlan.update({
      where: { id },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.price && { price: dto.price }),
        ...(dto.billingCycle && { billingCycle: dto.billingCycle }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async deletePlan(id: string) {
    const existing = await this.prisma.membershipPlan.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Membership plan with ID ${id} not found`);
    }
    // Soft delete
    return this.prisma.membershipPlan.update({
      where: { id },
      data: { isDeleted: true },
    });
  }

  // Members
  async createMember(dto: CreateMemberDto) {
    return this.prisma.member.create({
      data: {
        userId: dto.userId,
        planId: dto.planId,
        startDate: dto.startDate || new Date(),
        endDate: dto.endDate,
        status: dto.status || 'pending',
      },
      include: {
        plan: true,
        user: { select: { id: true, email: true, role: true } },
      },
    });
  }

  async findAllMembers() {
    return this.prisma.member.findMany({
      include: {
        plan: true,
        user: { select: { id: true, email: true, role: true } },
      },
    });
  }

  async findMember(id: string) {
    const member = await this.prisma.member.findUnique({
      where: { id },
      include: {
        plan: true,
        user: { select: { id: true, email: true, role: true } },
      },
    });
    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return member;
  }

  async updateMember(id: string, dto: UpdateMemberDto) {
    const existing = await this.prisma.member.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return this.prisma.member.update({
      where: { id },
      data: {
        ...(dto.planId && { planId: dto.planId }),
        ...(dto.status && { status: dto.status }),
        ...(dto.endDate && { endDate: dto.endDate }),
      },
    });
  }

  async deleteMember(id: string) {
    const existing = await this.prisma.member.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return this.prisma.member.delete({
      where: { id },
    });
  }

  async findMemberByUser(userId: string) {
    return this.prisma.member.findMany({
      where: { userId },
      include: {
        plan: true,
      },
    });
  }
}
