/**
 * Shared Configuration Package
 */

import { AppConfig, DatabaseConfig, RedisConfig, AuthConfig, EmailConfig, StorageConfig } from '@platform/types';

export const defaultConfig: AppConfig = {
  env: (process.env.NODE_ENV as 'development' | 'production' | 'test') || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'platform',
    ssl: process.env.DB_SSL === 'true',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0', 10),
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'default-jwt-secret-change-in-production',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshSecret: process.env.REFRESH_SECRET || 'default-refresh-secret-change-in-production',
    refreshExpiresIn: process.env.REFRESH_EXPIRES_IN || '7d',
  },
  email: {
    provider: (process.env.EMAIL_PROVIDER as 'smtp' | 'sendgrid' | 'ses') || 'smtp',
    from: process.env.EMAIL_FROM || 'noreply@example.com',
    smtp: {
      host: process.env.SMTP_HOST || 'localhost',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
      },
    },
  },
  storage: {
    provider: (process.env.STORAGE_PROVIDER as 'local' | 's3' | 'gcs') || 'local',
    bucket: process.env.STORAGE_BUCKET,
    region: process.env.STORAGE_REGION,
    accessKeyId: process.env.STORAGE_ACCESS_KEY_ID,
    secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY,
  },
};

export function getDatabaseConfig(): DatabaseConfig {
  return {
    ...defaultConfig.database,
    host: process.env.DB_HOST || defaultConfig.database.host,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || defaultConfig.database.username,
    password: process.env.DB_PASSWORD || defaultConfig.database.password,
    database: process.env.DB_NAME || defaultConfig.database.database,
  };
}

export function getRedisConfig(): RedisConfig {
  return {
    ...defaultConfig.redis,
    host: process.env.REDIS_HOST || defaultConfig.redis.host,
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0', 10),
  };
}

export function getAuthConfig(): AuthConfig {
  return {
    ...defaultConfig.auth,
    jwtSecret: process.env.JWT_SECRET || defaultConfig.auth.jwtSecret,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || defaultConfig.auth.jwtExpiresIn,
    refreshSecret: process.env.REFRESH_SECRET || defaultConfig.auth.refreshSecret,
    refreshExpiresIn: process.env.REFRESH_EXPIRES_IN || defaultConfig.auth.refreshExpiresIn,
  };
}

export function getEmailConfig(): EmailConfig {
  return {
    ...defaultConfig.email,
    provider: (process.env.EMAIL_PROVIDER as any) || defaultConfig.email.provider,
    from: process.env.EMAIL_FROM || defaultConfig.email.from,
  };
}

export function getStorageConfig(): StorageConfig {
  return {
    ...defaultConfig.storage,
    provider: (process.env.STORAGE_PROVIDER as any) || defaultConfig.storage.provider,
    bucket: process.env.STORAGE_BUCKET,
    region: process.env.STORAGE_REGION,
    accessKeyId: process.env.STORAGE_ACCESS_KEY_ID,
    secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY,
  };
}

export function validateConfig(config: AppConfig): void {
  const errors: string[] = [];

  if (!config.database.host) {
    errors.push('Database host is required');
  }

  if (!config.auth.jwtSecret || config.auth.jwtSecret === 'default-jwt-secret-change-in-production') {
    errors.push('JWT secret must be set in production');
  }

  if (!config.auth.refreshSecret || config.auth.refreshSecret === 'default-refresh-secret-change-in-production') {
    errors.push('Refresh secret must be set in production');
  }

  if (errors.length > 0) {
    throw new Error(`Configuration validation failed:\n${errors.join('\n')}`);
  }
}
