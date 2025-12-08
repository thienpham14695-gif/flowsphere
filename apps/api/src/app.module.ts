import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "@/infrastructure/prisma/prisma.module";
import { AuthModule } from "@/modules/auth/auth.module";
import { ClerkClientProvider } from "@/providers/clerk-client.provider";
import { AuthController } from "@/modules/auth/auth.controller";
import { OnboardingModule } from "@/modules/onboarding/onboarding.module";
import { PrismaExceptionFilterProvider } from "@/providers/prisma-exception-filter.provider";
import { IdentifyModule } from "@/modules/identify/identify.module";
import { WorkspaceModule } from "@/modules/workspace/workspace.module";
import { HttpExceptionFilterProvider } from "@/providers/http-exception.provider";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    IdentifyModule,
    AuthModule,
    OnboardingModule,
    WorkspaceModule,
  ],
  controllers: [AuthController],
  providers: [ClerkClientProvider, PrismaExceptionFilterProvider, HttpExceptionFilterProvider],
})
export class AppModule {}
