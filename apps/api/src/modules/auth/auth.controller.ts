import { Controller, Get, UnauthorizedException, UseGuards, UseInterceptors } from "@nestjs/common";
import { ClerkAuthGuard } from "@/core/guards/clerk-auth.guard";
import { AuthService } from "@/modules/auth/auth.service";
import { CurrentUser } from "@/core/decorators/current-user.decorator";
import type { AuthUser } from "@/core/types/request-with-auth";
import type { MeResponseDto } from "@acme/shared";
import { TransformResponseInterceptor } from "@/core/interceptors/transform-response/transform-response.interceptor";

@Controller("auth")
@UseGuards(ClerkAuthGuard)
@UseInterceptors(TransformResponseInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get("me")
  async getMe(@CurrentUser() user: AuthUser): Promise<MeResponseDto> {
    console.log("get me");
    if (!user) {
      throw new UnauthorizedException("No user found");
    }

    return this.authService.getCurrentUser(user);
  }
}
