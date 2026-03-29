import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';

export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  path?: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    const request = context.switchToHttp().getRequest<Request>();
    
    return next.handle().pipe(
      map((data) => ({
        success: true,
        message: 'Success',
        data,
        timestamp: new Date().toISOString(),
        path: request.url,
      })),
    );
  }
}

@Injectable()
export class PaginationInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    
    return next.handle().pipe(
      map((response) => {
        if (response.data && response.meta) {
          return {
            success: true,
            message: 'Success',
            data: response.data,
            meta: response.meta,
            timestamp: new Date().toISOString(),
            path: request.url,
          };
        }
        
        return {
          success: true,
          message: 'Success',
          data: response,
          timestamp: new Date().toISOString(),
          path: request.url,
        };
      }),
    );
  }
}