import { PrismaService } from "@/infrastructure/prisma/prisma.service";
import type { CompleteOnboardingDto, MeResponseDto } from "@acme/shared";
import { generateSlug } from "@acme/shared";
import { BadRequestException, Injectable } from "@nestjs/common";
import { AuthService } from "@/modules/auth/auth.service";
import type { AuthUser } from "@/core/types/request-with-auth";
import { WorkspaceRole } from "@acme/prisma";

@Injectable()
export class OnboardingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async completeOnboarding(user: AuthUser, payload: CompleteOnboardingDto): Promise<MeResponseDto> {
    const { id } = user;
    await this.assertNotOnboarded(id);

    await this.prisma.$transaction(async (tx) => {
      const slug = payload.workspaceSlug ?? generateSlug(payload.workspaceName);

      const workspace = await tx.workspace.create({
        data: {
          name: payload.workspaceName,
          slug,
          ownerId: id,
        },
      });

      await tx.workspaceMember.create({
        data: {
          role: WorkspaceRole.OWNER,
          userId: id,
          workspaceId: workspace.id,
        },
      });

      const project = await tx.project.create({
        data: {
          name: payload.projectName,
          workspaceId: workspace.id,
          description: payload.projectDescription,
        },
      });

      const board = await tx.board.create({
        data: {
          projectId: project.id,
          name: "Main board",
          workspaceId: workspace.id,
        },
      });

      await tx.column.createMany({
        data: [
          { boardId: board.id, name: "To Do", position: 0 },
          { boardId: board.id, name: "In progress", position: 1 },
          { boardId: board.id, name: "In Preview", position: 2 },
          { boardId: board.id, name: "Done", position: 3 },
        ],
      });

      await tx.user.update({
        where: { id: id },
        data: {
          defaultWorkspaceId: workspace.id,
          lastProjectId: project.id,
        },
      });
    });
    return this.authService.getCurrentUser({ ...user });
  }

  private async assertNotOnboarded(userId: string) {
    const membership = await this.prisma.workspaceMember.findFirst({
      where: { userId },
    });
    if (membership) {
      throw new BadRequestException("User already onboarded");
    }
  }
}
