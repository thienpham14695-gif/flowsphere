import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { ClerkStrategy } from "./clerk.strategy";
import { ClerkClientProvider } from "@/providers/clerk-client.provider";
import { ClerkAuthGuard } from "@/core/guards/clerk-auth.guard";
import { AuthController } from "@/modules/auth/auth.controller";
import { AuthService } from "@/modules/auth/auth.service";
import { IdentifyModule } from "@/modules/identify/identify.module";

@Module({
  imports: [
    PassportModule.register({
      defaultStrategy: "clerk",
    }),

    IdentifyModule,
  ],
  providers: [ClerkStrategy, ClerkClientProvider, ClerkAuthGuard, AuthService],
  exports: [PassportModule, ClerkAuthGuard, AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
