import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('GraphQLRequest');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const gqlContext = GqlExecutionContext.create(context);
    const info = gqlContext.getInfo();
    const args = gqlContext.getArgs();
    
    const requestId = this.generateRequestId();
    const startTime = Date.now();
    
    this.logger.log({
      requestId,
      operation: info.fieldName,
      operationType: info.operation.operation,
      arguments: this.sanitizeArguments(args),
      timestamp: new Date().toISOString(),
    });

    return next.handle().pipe(
      tap((response) => {
        const elapsedTime = Date.now() - startTime;
        this.logger.log({
          requestId,
          operation: info.fieldName,
          status: 'success',
          elapsedTimeMs: elapsedTime,
          timestamp: new Date().toISOString(),
        });
      }),
      catchError((error) => {
        const elapsedTime = Date.now() - startTime;
        this.logger.error({
          requestId,
          operation: info.fieldName,
          status: 'error',
          errorMessage: error.message,
          errorName: error.name,
          errorStack: error.stack,
          elapsedTimeMs: elapsedTime,
          timestamp: new Date().toISOString(),
        });
        throw error;
      }),
    );
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  }

  private sanitizeArguments(args: any): any {
    const sanitized = { ...args };
    
    if (sanitized.input?.password) {
      sanitized.input.password = '[REDACTED]';
    }
    
    return sanitized;
  }
}