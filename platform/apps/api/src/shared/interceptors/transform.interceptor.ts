import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
  success: boolean;
  timestamp: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;

    return next.handle().pipe(
      map((data) => ({
        data,
        meta: this.extractMeta(data),
        success: true,
        timestamp: new Date().toISOString(),
      })),
    );
  }

  private extractMeta(data: any): any {
    if (Array.isArray(data)) {
      return {
        total: data.length,
      };
    }
    
    if (data && typeof data === 'object') {
      if ('total' in data || 'page' in data || 'limit' in data) {
        return {
          total: data.total,
          page: data.page,
          limit: data.limit,
          totalPages: data.totalPages,
        };
      }
    }
    
    return undefined;
  }
}
