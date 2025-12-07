import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "@/app.controller";
import { AppService } from "@/app.service";
import { PrismaModule } from "@/infrastructure/prisma/prisma.module";
import { AuthModule } from "@/modules/auth/auth.module";
import { ClerkClientProvider } from "@/providers/clerk-client.provider";
import { AuthController } from "@/modules/auth/auth.controller";
import { OnboardingModule } from "@/modules/onboarding/onboarding.module";
import { PrismaExceptionFilterProvider } from "@/providers/prisma-exception-filter.provider";
import { IdentifyModule } from "@/modules/identify/identify.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    IdentifyModule,
    AuthModule,
    OnboardingModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService, ClerkClientProvider, PrismaExceptionFilterProvider],
})
export class AppModule {}
