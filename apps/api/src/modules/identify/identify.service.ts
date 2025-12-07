import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infrastructure/prisma/prisma.service";

@Injectable()
export class IdentifyService {
  constructor(private readonly prisma: PrismaService) {}

  async syncClerkUser(input: {
    clerkUserId: string;
    email: string;
    name?: string;
    avatarUrl?: string;
  }) {
    const { clerkUserId, email, name, avatarUrl } = input;

    const user = await this.prisma.user.upsert({
      where: { clerkUserId },
      update: {
        email,
        name: name ?? undefined,
        avatarUrl: avatarUrl ?? undefined,
      },
      create: {
        clerkUserId,
        email,
        name: name ?? undefined,
        avatarUrl: avatarUrl ?? undefined,
      },
    });

    return user;
  }

  async getUserByClerkId(clerkUserId: string) {
    return this.prisma.user.findUnique({
      where: { clerkUserId },
    });
  }
}
