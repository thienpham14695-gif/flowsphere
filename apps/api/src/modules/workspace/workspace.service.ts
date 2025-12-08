import { AuthUser } from "@/core/types/request-with-auth";
import { PrismaService } from "@/infrastructure/prisma/prisma.service";
import { WorkspaceRole } from "@acme/prisma";
import {
  type CreateWorkspaceDto,
  type InviteMemberDto,
  UpdateWorkspaceDto,
  type WorkspaceDetailResponseDto,
  WorkspaceDetailResponseSchema,
  type WorkspaceSummaryResponseDto,
  WorkspaceSummaryResponseSchema,
} from "@acme/shared";
import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class WorkspaceService {
  constructor(private readonly prismaService: PrismaService) {}
  async getMyWorkspaces(user: AuthUser): Promise<WorkspaceSummaryResponseDto[]> {
    const { id: userId, defaultWorkspaceId } = user;
    const memberships = await this.prismaService.workspaceMember.findMany({
      where: { userId },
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

    const raw = memberships.map((m) => ({
      id: m.workspace.id,
      name: m.workspace.name,
      slug: m.workspace.slug,
      role: m.role,
      isDefault: m.workspace.id === defaultWorkspaceId,
    }));

    return WorkspaceSummaryResponseSchema.array().parse(raw);
  }

  async updateWorkspace(workspaceId: string, input: UpdateWorkspaceDto) {
    return this.prismaService.workspace.update({
      where: { id: workspaceId },
      data: {
        ...(input.name && { name: input.name }),
      },
    });
  }

  async createWorkspace(
    user: AuthUser,
    input: CreateWorkspaceDto,
  ): Promise<WorkspaceDetailResponseDto> {
    const { id: userId, defaultWorkspaceId } = user;
    const { name } = input;
    const baseSlug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const slug = `${baseSlug}-${Math.floor(Math.random() * 1_0000)}`;

    const workspace = await this.prismaService.$transaction(async (tx) => {
      const ws = await tx.workspace.create({
        data: {
          name,
          slug,
          ownerId: user.id,
          members: { create: { userId, role: WorkspaceRole.OWNER } },
        },
      });

      if (!defaultWorkspaceId) {
        await tx.user.update({
          where: { id: userId },
          data: { defaultWorkspaceId: ws.id },
        });
      }

      return ws;
    });

    const dto: WorkspaceDetailResponseDto = {
      id: workspace.id,
      name: workspace.name,
      slug: workspace.slug,
      role: WorkspaceRole.OWNER,
      createdAt: workspace.createdAt.toISOString(),
      updatedAt: workspace.updatedAt.toISOString(),
    };

    return WorkspaceDetailResponseSchema.parse(dto);
  }

  async switchActiveWorkspace(user: AuthUser, workspaceId: string) {
    const { id: userId } = user;

    await this.prismaService.user.update({
      where: { id: userId },
      data: {
        defaultWorkspaceId: workspaceId,
      },
    });

    return this.prismaService.user.findUnique({
      where: { id: userId },
    });
  }

  async listMembers(workspaceId: string) {
    return this.prismaService.workspaceMember.findMany({
      where: { workspaceId },
      select: {
        id: true,
        role: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            avatarUrl: true,
          },
        },
      },
    });
  }

  async inviteMember(params: { workspaceId: string; inviterId: string; input: InviteMemberDto }) {
    const { workspaceId, inviterId, input } = params;
    const token = crypto.randomUUID();

    return this.prismaService.invitation.create({
      data: {
        workspaceId,
        email: input.email.toLowerCase(),
        role: input.role,
        token,
        invitedById: inviterId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
  }

  async acceptInvitation(user: AuthUser, token: string) {
    return this.prismaService.$transaction(async (tx) => {
      const invite = await tx.invitation.findUnique({
        where: { token },
      });

      if (!invite || invite.status !== "PENDING") {
        throw new NotFoundException("Invitation not found or already processed");
      }

      if (invite.expiresAt && invite.expiresAt < new Date()) {
        throw new ForbiddenException("Invitation has expired");
      }

      if (invite.email.toLowerCase() !== user.email.toLowerCase()) {
        throw new ForbiddenException("This invite is not for your email");
      }

      // Create membership entry and update invitation status
      await tx.workspaceMember.upsert({
        where: {
          userId_workspaceId: {
            userId: user.id,
            workspaceId: invite.workspaceId,
          },
        },
        create: {
          userId: user.id,
          workspaceId: invite.workspaceId,
          role: invite.role,
        },
        update: {
          role: invite.role,
        },
      });

      await tx.invitation.update({
        where: { id: invite.id },
        data: { status: "ACCEPTED" },
      });

      // If no default workspace set yet, use the one that just joined as default
      const currentUser = await tx.user.findUnique({ where: { id: user.id } });

      if (!currentUser?.defaultWorkspaceId) {
        await tx.user.update({
          where: { id: user.id },
          data: {
            defaultWorkspaceId: invite.workspaceId,
          },
        });
      }

      return invite;
    });
  }
}
