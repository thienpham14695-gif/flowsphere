import { Injectable } from "@nestjs/common";
import { Prisma, User } from "@acme/prisma";
import { PrismaService } from "@/infrastructure/prisma/prisma.service";

@Injectable()
export class IdentifyService {
  constructor(private readonly prisma: PrismaService) {}

  async syncClerkUser(input: {
    clerkUserId: string;
    email: string;
    name?: string;
    avatarUrl?: string;
  }): Promise<User> {
    const { clerkUserId, email, name, avatarUrl } = input;

    const profileData = {
      email,
      name: name ?? null,
      avatarUrl: avatarUrl ?? null,
    };

    try {
      // Normal flow: upsert by Clerk user id (single query in almost all cases).
      return await this.prisma.user.upsert({
        where: { clerkUserId },
        update: profileData,
        create: { clerkUserId, ...profileData },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        // P2002: some unique constraint failed.
        // For this service, the interesting case is:
        // - user was recreated in Clerk with the same email (new clerkUserId)
        // → try to attach the new clerkUserId to the existing user by email.
        const existing = await this.prisma.user.findUnique({
          where: { email },
        });

        if (existing) {
          return this.prisma.user.update({
            where: { id: existing.id },
            data: {
              clerkUserId,
              name: profileData.name,
              avatarUrl: profileData.avatarUrl,
            },
          });
        }
      }

      // Any other error (or unexpected P2002) is handled by the global PrismaExceptionFilter.
      throw error;
    }
  }

  async getUserByClerkId(clerkUserId: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { clerkUserId },
    });
  }
}
