import { Injectable, UnauthorizedException, Inject, Logger } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-custom";
import { Request } from "express";
import { verifyToken, type ClerkClient } from "@clerk/backend";
import { User as DbUser } from "@acme/prisma/generated/client";

import { ConfigService } from "@nestjs/config";
import { IdentifyService } from "@/modules/identify/identify.service";

@Injectable()
export class ClerkStrategy extends PassportStrategy(Strategy, "clerk") {
  private readonly logger = new Logger(ClerkStrategy.name);

  constructor(
    private indentifyService: IdentifyService,
    @Inject("ClerkClient") private clerkClient: ClerkClient,
    private configService: ConfigService,
  ) {
    super();
  }

  async validate(req: Request): Promise<DbUser> {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.toString().startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing or invalid Authorization header");
    }

    const token = authHeader.toString().slice("Bearer ".length).trim();

    const secretKey = this.configService.get<string>("CLERK_SECRET_KEY");
    if (!secretKey) {
      this.logger.error("CLERK_SECRET_KEY is not configured");
    }

    try {
      const { sub: clerkUserId } = await verifyToken(token, {
        secretKey: secretKey,
      });

      if (!clerkUserId) {
        throw new UnauthorizedException("Invalid Clerk token");
      }

      const clerkUser = await this.clerkClient.users.getUser(clerkUserId);

      const email = clerkUser.emailAddresses?.[0]?.emailAddress ?? "";

      const name =
        (clerkUser.fullName ??
          [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ")) ||
        undefined;

      const avatarUrl = clerkUser.imageUrl;

      // Sync clerk user data to databaser
      const user = await this.indentifyService.syncClerkUser({
        clerkUserId,
        email,
        name,
        avatarUrl,
      });

      return user;
    } catch (error) {
      this.logger.error("Clerk token validation failed", error as Error);
      throw new UnauthorizedException("Invalid token");
    }
  }
}
