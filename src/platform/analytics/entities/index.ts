export class AnalyticsEvent {
  id: string;
  tenantId: string;
  userId?: string;
  eventType: string;
  eventName: string;
  properties: Record<string, any>;
  timestamp: Date;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  url?: string;
}

export class AnalyticsMetric {
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
  dimensions: Record<string, string>;
}

export class AnalyticsReport {
  id: string;
  tenantId: string;
  name: string;
  type: 'usage' | 'performance' | 'revenue' | 'engagement';
  metrics: AnalyticsMetric[];
  dateRange: {
    start: Date;
    end: Date;
  };
  generatedAt: Date;
  status: 'pending' | 'completed' | 'failed';
}

export class AnalyticsDashboard {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  widgets: DashboardWidget[];
  layout: DashboardLayout;
  visibility: 'private' | 'shared' | 'public';
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export class DashboardWidget {
  id: string;
  type: 'chart' | 'metric' | 'table' | 'list';
  title: string;
  config: WidgetConfig;
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
}

export interface WidgetConfig {
  metric?: string;
  chartType?: 'line' | 'bar' | 'pie' | 'area';
  dataSource?: string;
  filters?: Record<string, any>;
}

export interface DashboardLayout {
  columns: number;
  rows: number;
}

export class UsageStats {
  apiCalls: number;
  storage: number;
  bandwidth: number;
  activeUsers: number;
  period: {
    start: Date;
    end: Date;
  };
  trend: 'up' | 'down' | 'stable';
  percentageChange: number;
}
