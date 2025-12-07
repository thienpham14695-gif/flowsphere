import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "@/core/types/request-with-auth";

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext): AuthUser => {
  const request = ctx.switchToHttp().getRequest<{ user?: AuthUser }>();
  if (!request.user) {
    throw new Error("User not found in request");
  }
  return request.user;
});
