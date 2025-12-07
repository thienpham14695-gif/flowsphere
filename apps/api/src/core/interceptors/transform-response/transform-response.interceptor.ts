import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from "@nestjs/common";
import { map, Observable, tap } from "rxjs";
import { Request } from "express";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  private readonly logger = new Logger(TransformResponseInterceptor.name);
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const { method, url } = request;
    const startedAt = Date.now();

    return next.handle().pipe(
      map((data: T): ApiResponse<T> => {
        // If the data already conforms to our API response structure, we don't need to modify it
        if (
          data &&
          typeof data === "object" &&
          "success" in data &&
          "data" in data &&
          "path" in data &&
          "timestamp" in data
        ) {
          return data as ApiResponse<T>;
        }

        return {
          success: true,
          data,
          path: url,
          timestamp: new Date().toISOString(),
        };
      }),
      tap(() => {
        const duration = Date.now() - startedAt;
        this.logger.log(`${method} ${url} - ${duration}ms`);
      }),
    );
  }
}
