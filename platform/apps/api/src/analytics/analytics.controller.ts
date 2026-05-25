import {
  Controller,
  Get,
  Query,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsQueryDto, DashboardMetricsDto } from './dto/analytics.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get()
  async getAnalytics(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getAnalytics(query);
  }

  @Get('dashboard')
  async getDashboardMetrics(@Query() dto: DashboardMetricsDto) {
    return this.analyticsService.getDashboardMetrics(dto);
  }

  @Get('leads')
  async getLeadAnalytics(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getLeadAnalytics(query);
  }

  @Get('memberships')
  async getMembershipAnalytics(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getMembershipAnalytics(query);
  }

  @Get('cms')
  async getCmsAnalytics(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getCmsAnalytics(query);
  }

  @Get('users')
  async getUserAnalytics(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getUserAnalytics(query);
  }

  @Get('trend/:metric')
  async getTrend(@Param('metric') metric: string, @Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getTrend(metric, query);
  }
}
