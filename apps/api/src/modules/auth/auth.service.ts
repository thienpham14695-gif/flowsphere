import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infrastructure/prisma/prisma.service";
import type { AuthUser } from "@/core/types/request-with-auth";
import {
  MeResponseSchema,
  type MeResponseDto,
  type WorkspaceSummaryResponseDto,
} from "@acme/shared";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async getCurrentUser(user: AuthUser): Promise<MeResponseDto> {
    const memberships = await this.prisma.workspaceMember.findMany({
      where: { userId: user.id },
      select: {
        role: true,
        workspace: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return this.buildMeResponse(user, memberships);
  }

  private buildMeResponse(
    user: AuthUser,
    memberships: Array<{
      role: WorkspaceSummaryResponseDto["role"];
      workspace: {
        id: string;
        name: string;
        slug: string;
      };
    }>,
  ): MeResponseDto {
    const workspaces: WorkspaceSummaryResponseDto[] = memberships.map((m) => ({
      id: m.workspace.id,
      name: m.workspace.name,
      slug: m.workspace.slug,
      role: m.role,
      isDefault: m.workspace.id === user.defaultWorkspaceId,
    }));

    const hasCompletedOnboarding = workspaces.length > 0;

    const activeWorkspaceId =
      user.defaultWorkspaceId && workspaces.some((w) => w.id === user.defaultWorkspaceId)
        ? user.defaultWorkspaceId
        : (workspaces[0]?.id ?? null);

    const activeWorkspaceSlug = workspaces.find((w) => w.id === activeWorkspaceId)?.slug ?? null;

    // “Source of truth” cho shape response: Zod schema
    const dto = MeResponseSchema.parse({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatarUrl: user.avatarUrl,
        defaultWorkspaceId: user.defaultWorkspaceId,
        lastProjectId: user.lastProjectId,
      },
      workspaces,
      hasCompletedOnboarding,
      activeWorkspaceSlug,
      activeWorkspaceId,
    });

    return dto;
  }
}
