import { APP_FILTER } from "@nestjs/core";
import { PrismaExceptionFilter } from "@/core/filters/prisma-exception.filter";

export const PrismaExceptionFilterProvider = {
  provide: APP_FILTER,
  useClass: PrismaExceptionFilter,
};
