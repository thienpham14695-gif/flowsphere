export interface ApiBase {
  ok: boolean;
  status: number;
  path: string;
  timestamp: string; // ISO date
  requestId?: string;
}

export interface ApiSuccessResponse<T> extends ApiBase {
  ok: true;
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      totalItems: number;
      totalPages: number;
    };
    [key: string]: unknown;
  };
}

export interface ApiErrorResponse extends ApiBase {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown; // context (Prisma, Zod, ...)
    validationErrors?: Record<string, string[]>; //  Zod/class-validator
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
