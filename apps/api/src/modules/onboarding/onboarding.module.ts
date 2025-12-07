import { Module } from "@nestjs/common";
import { OnboardingController } from "@/modules/onboarding/onboarding.controller";
import { AuthModule } from "@/modules/auth/auth.module";
import { OnboardingService } from "@/modules/onboarding/onboarding.service";

@Module({
  imports: [AuthModule],
  controllers: [OnboardingController],
  providers: [OnboardingService],
})
export class OnboardingModule {}
