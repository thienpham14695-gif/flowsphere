import { Prisma } from "@acme/prisma";
import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus, Logger } from "@nestjs/common";
import { Request, Response } from "express";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter<Prisma.PrismaClientKnownRequestError> {
  private readonly logger = new Logger(PrismaExceptionFilter.name);
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = "Internal server error";

    switch (exception.code) {
      case "P2002": {
        // Unique constraint failed
        const target = exception.meta?.target as string[] | undefined;
        message = `Unique constraint failed on field(s): ${target?.join(", ") ?? "unknown"}`;
        status = HttpStatus.CONFLICT; // 409
        break;
      }
      case "P2025": {
        // Record not found
        message = "Record not found";
        status = HttpStatus.NOT_FOUND; // 404
        break;
      }
      default: {
        this.logger.error(`Unhandled Prisma error code: ${exception.code}`, exception.stack);
      }
    }

    response.status(status).json({
      statusCode: status,
      message,
      error: "Database Error",
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
