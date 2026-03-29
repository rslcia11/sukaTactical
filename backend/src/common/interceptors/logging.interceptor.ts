import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const { method, url, ip, body } = request;
    const userAgent = request.get('user-agent') || '';
    const userId = (request.user as any)?.id;

    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const statusCode = response.statusCode;
        
        this.logger.log(
          `${method} ${url} ${statusCode} - ${duration}ms - ${ip} - ${userAgent} ${userId ? `- User: ${userId}` : ''}`,
        );

        if (process.env.NODE_ENV === 'development' && Object.keys(body).length > 0) {
          this.logger.debug(`Request Body: ${JSON.stringify(body)}`, 'Request');
        }
      }),
    );
  }
}