import { HttpExceptionFilter } from "@/core/filters/http-exception.filter";
import { APP_FILTER } from "@nestjs/core";

export const HttpExceptionFilterProvider = {
  provide: APP_FILTER,
  useClass: HttpExceptionFilter,
};
