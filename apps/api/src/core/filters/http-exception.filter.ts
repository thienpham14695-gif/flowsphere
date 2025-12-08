import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Request, Response } from "express";
import type { ApiErrorResponse } from "@acme/shared";

type HttpErrorBody = {
  message?: string | string[];
  code?: string;
  validationErrors?: Record<string, string[]>;
  [key: string]: unknown;
};

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const path = req.url;
    const timestamp = new Date().toISOString();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = "INTERNAL_SERVER_ERROR";
    let message = "Internal server error";
    let details: unknown = undefined;
    let validationErrors: Record<string, string[]> | undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const raw = exception.getResponse();

      if (typeof raw === "string") {
        // case throw new HttpException("msg", 400)
        message = raw;
      } else if (typeof raw === "object" && raw !== null) {
        // case throw new BadRequestException({ message, code, validationErrors })
        const r = raw as HttpErrorBody;
        const msg = Array.isArray(r.message) ? r.message.join(", ") : r.message;

        if (msg) {
          message = msg;
        }

        details = r;

        if (r.code) {
          code = r.code;
        }

        if (r.validationErrors) {
          validationErrors = r.validationErrors;
        }
      }
    } else if (exception instanceof Error) {
      details = exception.message;
    } else {
      details = String(exception);
    }

    const body: ApiErrorResponse = {
      ok: false,
      status,
      path,
      timestamp,
      error: {
        code,
        message,
        details,
        validationErrors,
      },
    };

    res.status(status).json(body);
  }
}
