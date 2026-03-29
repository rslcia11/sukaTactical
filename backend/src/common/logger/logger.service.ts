import { Injectable, Logger, Scope } from '@nestjs/common';
import { Request, Response } from 'express';

export interface LogContext {
  userId?: string;
  ip?: string;
  method?: string;
  path?: string;
  params?: Record<string, any>;
  query?: Record<string, any>;
  body?: Record<string, any>;
}

@Injectable({ scope: Scope.TRANSIENT })
export class AppLogger extends Logger {
  private loggerContext: string = 'App';

  setContext(context: string) {
    this.loggerContext = context;
  }

  logRequest(req: Request, res: Response, duration: number) {
    const { method, url, ip } = req;
    const statusCode = res.statusCode;
    const userAgent = req.get('user-agent') || '';
    
    this.log(
      `${method} ${url} ${statusCode} - ${duration}ms - ${ip} - ${userAgent}`,
      'HTTP',
    );
  }

  info(message: string, context?: string) {
    super.log(message, context || this.loggerContext);
  }

  warn(message: string, context?: string) {
    super.warn(message, context || this.loggerContext);
  }

  error(message: string, trace?: string, context?: string) {
    super.error(message, trace, context || this.loggerContext);
  }

  debug(message: string, context?: string) {
    super.debug(message, context || this.loggerContext);
  }

  logApiCall(service: string, method: string, duration: number, success = true) {
    const status = success ? '✓' : '✗';
    this.debug(`${status} ${service}.${method} - ${duration}ms`, 'API');
  }

  logDatabaseQuery(query: string, duration: number) {
    this.debug(`Query: ${query.slice(0, 100)}... - ${duration}ms`, 'DB');
  }

  logUserAction(userId: string, action: string, details?: any) {
    this.log(`User ${userId}: ${action} - ${JSON.stringify(details || {})}`, 'USER');
  }
}

export const logger = new AppLogger();