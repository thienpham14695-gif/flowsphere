// transform-response.interceptor.ts
import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from "@nestjs/common";
import { Observable, map, tap } from "rxjs";
import { Request, Response } from "express";
import { ApiResponse, ApiSuccessResponse } from "@acme/shared";

function isApiResponse<T>(value: unknown): value is ApiResponse<T> {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return "ok" in v && "status" in v && "path" in v && "timestamp" in v;
}

@Injectable()
export class TransformResponseInterceptor<T = any> implements NestInterceptor<T, ApiResponse<T>> {
  private readonly logger = new Logger(TransformResponseInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    const httpCtx = context.switchToHttp();
    const req = httpCtx.getRequest<Request>();
    const res = httpCtx.getResponse<Response>();
    const { method, url } = req;
    const startedAt = Date.now();

    return next.handle().pipe(
      map((data: unknown): ApiResponse<T> => {
        if (isApiResponse<T>(data)) {
          return data;
        }

        const status = res.statusCode || 200;

        const wrapped: ApiSuccessResponse<T> = {
          ok: true,
          status,
          data: data as T,
          path: url,
          timestamp: new Date().toISOString(),
        };

        return wrapped;
      }),
      tap(() => {
        const duration = Date.now() - startedAt;
        this.logger.log(`${method} ${url} - ${duration}ms`);
      }),
    );
  }
}
