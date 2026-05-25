/**
 * Shared Types Package
 * 
 * Common TypeScript types and interfaces used across the platform
 */

// Common Utility Types
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Async<T> = Promise<T>;

// Result Types
export interface Result<T, E = Error> {
  success: boolean;
  data?: T;
  error?: E;
}

export interface SuccessResult<T> {
  success: true;
  data: T;
}

export interface FailureResult<E = Error> {
  success: false;
  error: E;
}

// Pagination Types
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    currentPage: number;
    hasMore: boolean;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: Record<string, any>;
  timestamp: string;
  path: string;
  method: string;
}

export interface ApiError {
  statusCode: number;
  message: string | string[];
  error?: string;
  code?: string;
  details?: any;
  stack?: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  permissions: string[];
  tenantId?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthenticatedUser extends User {
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
}

// Tenant Types
export interface Tenant {
  id: string;
  name: string;
  slug: string;
  status: TenantStatus;
  plan: TenantPlan;
  settings: TenantSettings;
  createdAt: Date;
  updatedAt: Date;
}

export type TenantStatus = 'active' | 'suspended' | 'inactive';
export type TenantPlan = 'free' | 'pro' | 'enterprise';

export interface TenantSettings {
  branding?: {
    logoUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  features?: {
    analytics?: boolean;
    webhooks?: boolean;
    auditLog?: boolean;
    customDomain?: boolean;
  };
  limits?: {
    maxUsers?: number;
    maxStorage?: number;
    maxApiCalls?: number;
  };
}

// Membership Types
export interface Membership {
  id: string;
  tenantId: string;
  userId: string;
  role: MembershipRole;
  permissions: string[];
  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type MembershipRole = 'owner' | 'admin' | 'member' | 'viewer';
export type MembershipStatus = 'active' | 'inactive' | 'pending';

// Audit Types
export interface AuditLog {
  id: string;
  tenantId: string;
  action: string;
  resource: string;
  resourceId?: string;
  actor: AuditActor;
  previousValue?: any;
  newValue?: any;
  metadata: Record<string, any>;
  timestamp: Date;
}

export interface AuditActor {
  userId: string;
  email: string;
  name: string;
  ipAddress?: string;
  userAgent?: string;
}

// Webhook Types
export interface Webhook {
  id: string;
  tenantId: string;
  name: string;
  url: string;
  events: string[];
  status: 'active' | 'inactive';
  secret: string;
  headers?: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface WebhookDelivery {
  id: string;
  webhookId: string;
  event: string;
  payload: any;
  status: 'pending' | 'success' | 'failed' | 'retrying';
  attempts: number;
  responseCode?: number;
  errorMessage?: string;
  deliveredAt?: Date;
  nextRetryAt?: Date;
  createdAt: Date;
}

// Analytics Types
export interface AnalyticsMetric {
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
  dimensions: Record<string, string>;
}

export interface UsageStats {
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

// Configuration Types
export interface AppConfig {
  env: 'development' | 'production' | 'test';
  port: number;
  database: DatabaseConfig;
  redis: RedisConfig;
  auth: AuthConfig;
  email: EmailConfig;
  storage: StorageConfig;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  ssl?: boolean;
}

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db?: number;
}

export interface AuthConfig {
  jwtSecret: string;
  jwtExpiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
}

export interface EmailConfig {
  provider: 'smtp' | 'sendgrid' | 'ses';
  from: string;
  smtp?: {
    host: string;
    port: number;
    secure: boolean;
    auth: {
      user: string;
      pass: string;
    };
  };
}

export interface StorageConfig {
  provider: 'local' | 's3' | 'gcs';
  bucket?: string;
  region?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
}
