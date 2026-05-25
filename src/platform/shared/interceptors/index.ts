import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
    currentPage?: number;
    hasMore?: boolean;
  };
  timestamp: string;
  path: string;
  method: string;
}

@Injectable()
export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      tap((data) => {
        const wrappedResponse: ApiResponse<T> = {
          success: true,
          data: data,
          timestamp: new Date().toISOString(),
          path: request.url,
          method: request.method,
        };

        // Add pagination metadata if available
        if (this.isPaginatedResponse(data)) {
          wrappedResponse.meta = {
            total: data.total,
            page: data.page,
            limit: data.limit,
            totalPages: Math.ceil(data.total / data.limit),
            currentPage: data.page,
            hasMore: data.page * data.limit < data.total,
          };
        }

        response.locals.transformedResponse = wrappedResponse;
      }),
    );
  }

  private isPaginatedResponse(data: any): boolean {
    return (
      data &&
      typeof data === 'object' &&
      'data' in data &&
      'total' in data &&
      'page' in data &&
      'limit' in data
    );
  }
}

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const startTime = Date.now();
    const { method, url, ip, headers } = request;

    console.log(`[Request] ${method} ${url} - IP: ${ip}`);

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const statusCode = response.statusCode;
        console.log(
          `[Response] ${method} ${url} - ${statusCode} - ${duration}ms`,
        );
      }),
    );
  }
}

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    // Only cache GET requests
    if (request.method !== 'GET') {
      return next.handle();
    }

    // Check if cache exists (simplified - use Redis in production)
    const cacheKey = `cache:${request.url}`;
    const cachedData = this.getFromCache(cacheKey);

    if (cachedData) {
      response.set('X-Cache', 'HIT');
      return new Observable((observer) => observer.next(cachedData));
    }

    return next.handle().pipe(
      tap((data) => {
        // Cache the response (simplified - use Redis in production)
        this.setInCache(cacheKey, data, 300); // 5 minutes TTL
        response.set('X-Cache', 'MISS');
      }),
    );
  }

  private getFromCache(key: string): any {
    // TODO: Implement with Redis
    return null;
  }

  private setInCache(key: string, data: any, ttl: number): void {
    // TODO: Implement with Redis
  }
}

@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle();
    // TODO: Implement timeout logic with RxJS timeout operator
  }
}
