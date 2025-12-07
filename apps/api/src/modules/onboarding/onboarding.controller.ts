import { Body, Controller, Post, UseGuards, UseInterceptors } from "@nestjs/common";
import { OnboardingService } from "./onboarding.service";
import { CurrentUser } from "@/core/decorators/current-user.decorator";
import type { AuthUser } from "@/core/types/request-with-auth";
import type { CompleteOnboardingDto } from "@acme/shared";
import { CompleteOnboardingSchema } from "@acme/shared";
import { ClerkAuthGuard } from "@/core/guards/clerk-auth.guard";
import { ZodValidationPipe } from "@/core/pipes/zod-validation/zod-validation.pipe";
import { TransformResponseInterceptor } from "@/core/interceptors/transform-response/transform-response.interceptor";

@Controller("onboarding")
@UseGuards(ClerkAuthGuard)
@UseInterceptors(TransformResponseInterceptor)
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post("complete")
  completeOnboarding(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(CompleteOnboardingSchema))
    payload: CompleteOnboardingDto,
  ) {
    return this.onboardingService.completeOnboarding(user, payload);
  }
}
