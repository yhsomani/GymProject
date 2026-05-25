import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AnalyticsQueryDto, DashboardMetricsDto, TimeRange } from './dto/analytics.dto';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getAnalytics(query: AnalyticsQueryDto) {
    const { type, timeRange, startDate, endDate, tenantId } = query;
    
    if (type) {
      switch (type) {
        case 'leads':
          return this.getLeadAnalytics(query);
        case 'memberships':
          return this.getMembershipAnalytics(query);
        case 'cms':
          return this.getCmsAnalytics(query);
        case 'users':
          return this.getUserAnalytics(query);
      }
    }

    // Return combined analytics
    const [leads, memberships, cms, users] = await Promise.all([
      this.getLeadAnalytics(query),
      this.getMembershipAnalytics(query),
      this.getCmsAnalytics(query),
      this.getUserAnalytics(query),
    ]);

    return { leads, memberships, cms, users };
  }

  async getDashboardMetrics(dto: DashboardMetricsDto) {
    const { tenantId, timeRange } = dto;
    const dateFilter = this.getDateFilter(timeRange);

    const where: any = tenantId ? { tenantId } : {};
    if (dateFilter) where.createdAt = dateFilter;

    const [totalLeads, totalMembers, totalUsers, publishedPages] = await Promise.all([
      this.prisma.lead.count({ where }),
      this.prisma.member.count(),
      this.prisma.user.count({ where }),
      this.prisma.cmsPage.count({ where: { ...where, isPublished: true } }),
    ]);

    const recentLeads = await this.prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, firstName: true, lastName: true, status: true, createdAt: true },
    });

    return {
      summary: {
        totalLeads,
        totalMembers,
        totalUsers,
        publishedPages,
      },
      recentLeads,
    };
  }

  async getLeadAnalytics(query: AnalyticsQueryDto) {
    const { tenantId, timeRange } = query;
    const dateFilter = this.getDateFilter(timeRange);
    const where: any = tenantId ? { tenantId } : {};
    if (dateFilter) where.createdAt = dateFilter;

    const total = await this.prisma.lead.count({ where });
    
    const byStatus = await this.prisma.lead.groupBy({
      by: ['status'],
      where,
      _count: true,
    });

    const conversionRate = await this.calculateConversionRate(where);

    return { total, byStatus, conversionRate };
  }

  async getMembershipAnalytics(query: AnalyticsQueryDto) {
    const { timeRange } = query;
    const dateFilter = this.getDateFilter(timeRange);
    const where: any = {};
    if (dateFilter) where.createdAt = dateFilter;

    const total = await this.prisma.member.count();
    
    const byStatus = await this.prisma.member.groupBy({
      by: ['status'],
      _count: true,
    });

    const byPlan = await this.prisma.member.groupBy({
      by: ['planId'],
      _count: true,
    });

    return { total, byStatus, byPlan };
  }

  async getCmsAnalytics(query: AnalyticsQueryDto) {
    const { tenantId } = query;
    const where: any = tenantId ? { tenantId } : {};

    const total = await this.prisma.cmsPage.count({ where });
    const published = await this.prisma.cmsPage.count({ where: { ...where, isPublished: true } });
    
    const revisions = await this.prisma.cmsRevision.count({
      where: { page: { tenantId } },
    });

    return { total, published, revisions };
  }

  async getUserAnalytics(query: AnalyticsQueryDto) {
    const { tenantId, timeRange } = query;
    const dateFilter = this.getDateFilter(timeRange);
    const where: any = tenantId ? { tenantId } : {};
    if (dateFilter) where.createdAt = dateFilter;

    const total = await this.prisma.user.count({ where });
    
    const byRole = await this.prisma.user.groupBy({
      by: ['role'],
      where,
      _count: true,
    });

    return { total, byRole };
  }

  async getTrend(metric: string, query: AnalyticsQueryDto) {
    const { timeRange, tenantId } = query;
    const where: any = tenantId ? { tenantId } : {};

    // Group by time period based on metric
    let groupByField = 'createdAt';
    switch (timeRange) {
      case 'day':
        // Group by hour
        break;
      case 'week':
        // Group by day
        break;
      case 'month':
        // Group by day
        break;
      case 'year':
        // Group by month
        break;
    }

    switch (metric) {
      case 'leads':
        return this.getLeadTrend(where, timeRange);
      case 'memberships':
        return this.getMembershipTrend(where, timeRange);
      default:
        return { message: 'Metric not found' };
    }
  }

  private getDateFilter(timeRange?: TimeRange): any {
    const now = new Date();
    switch (timeRange) {
      case 'day':
        return { gte: new Date(now.setDate(now.getDate() - 1)) };
      case 'week':
        return { gte: new Date(now.setDate(now.getDate() - 7)) };
      case 'month':
        return { gte: new Date(now.setMonth(now.getMonth() - 1)) };
      case 'year':
        return { gte: new Date(now.setFullYear(now.getFullYear() - 1)) };
      default:
        return undefined;
    }
  }

  private async calculateConversionRate(where: any) {
    const total = await this.prisma.lead.count({ where });
    const converted = await this.prisma.lead.count({
      where: { ...where, status: 'Converted' },
    });
    return total > 0 ? ((converted / total) * 100).toFixed(2) + '%' : '0%';
  }

  private async getLeadTrend(where: any, timeRange?: TimeRange) {
    // Simplified trend calculation
    const dateFilter = this.getDateFilter(timeRange);
    if (dateFilter) where.createdAt = dateFilter;
    
    const leads = await this.prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'asc' },
      select: { createdAt: true },
    });

    // Group by day
    const trendMap = new Map<string, number>();
    leads.forEach((lead) => {
      const day = lead.createdAt.toISOString().split('T')[0];
      trendMap.set(day, (trendMap.get(day) || 0) + 1);
    });

    return Array.from(trendMap.entries()).map(([date, count]) => ({ date, count }));
  }

  private async getMembershipTrend(where: any, timeRange?: TimeRange) {
    const dateFilter = this.getDateFilter(timeRange);
    if (dateFilter) where.createdAt = dateFilter;
    
    const members = await this.prisma.member.findMany({
      where,
      orderBy: { createdAt: 'asc' },
      select: { createdAt: true },
    });

    const trendMap = new Map<string, number>();
    members.forEach((member) => {
      const day = member.createdAt.toISOString().split('T')[0];
      trendMap.set(day, (trendMap.get(day) || 0) + 1);
    });

    return Array.from(trendMap.entries()).map(([date, count]) => ({ date, count }));
  }
}
