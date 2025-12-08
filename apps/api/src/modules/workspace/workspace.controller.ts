import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { WorkspaceService } from "@/modules/workspace/workspace.service";
import { CurrentUser } from "@/core/decorators/current-user.decorator";
import type { AuthUser } from "@/core/types/request-with-auth";
import { ClerkAuthGuard } from "@/core/guards/clerk-auth.guard";
import { ZodValidationPipe } from "@/core/pipes/zod-validation/zod-validation.pipe";
import {
  type CreateWorkspaceDto,
  type UpdateWorkspaceDto,
  type InviteMemberDto,
  CreateWorkspaceSchema,
  InviteMemberSchema,
  UpdateWorkspaceSchema,
} from "@acme/shared";
import { WorkspaceAccessGuard } from "@/core/guards/workspace-access.guard";
import { WorkspaceRoleRequired } from "@/core/decorators/workspace-role.decorator";
import type { RequestWithUser } from "@/core/types/request-with-workspace";
import { WorkspaceRole } from "@acme/prisma";

@Controller("workspace")
export class WorkspaceController {
  constructor(private readonly workspaceService: WorkspaceService) {}

  @Get()
  @UseGuards(ClerkAuthGuard)
  async getMyWorkspaces(@CurrentUser() user: AuthUser) {
    return this.workspaceService.getMyWorkspaces(user);
  }
  @Post()
  @UseGuards(ClerkAuthGuard)
  async createWorkspace(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(CreateWorkspaceSchema)) body: CreateWorkspaceDto,
  ) {
    return this.workspaceService.createWorkspace(user, body);
  }

  @Patch(":workspaceSlug")
  @UseGuards(ClerkAuthGuard, WorkspaceAccessGuard)
  @WorkspaceRoleRequired(WorkspaceRole.ADMIN)
  async updateWorkspace(
    @Req() req: RequestWithUser,
    @Body(new ZodValidationPipe(UpdateWorkspaceSchema)) body: UpdateWorkspaceDto,
  ) {
    const workspaceId = req.workspace!.id;
    return this.workspaceService.updateWorkspace(workspaceId, body);
  }

  @Post(":workspaceSlug/switch")
  @UseGuards(ClerkAuthGuard, WorkspaceAccessGuard)
  async switchActiveWorkspace(@Req() req: RequestWithUser, @CurrentUser() user: AuthUser) {
    const workspaceId = req.workspace!.id;
    const updatedUser = await this.workspaceService.switchActiveWorkspace(user, workspaceId);
    return { user: updatedUser };
  }

  @Get(":workspaceSlug/members")
  @UseGuards(ClerkAuthGuard, WorkspaceAccessGuard)
  @WorkspaceRoleRequired("VIEWER")
  async listMembers(@Req() req: RequestWithUser) {
    const workspaceId = req.workspace!.id;
    return this.workspaceService.listMembers(workspaceId);
  }

  @Post(":workspaceSlug/invitations")
  @UseGuards(ClerkAuthGuard, WorkspaceAccessGuard)
  @WorkspaceRoleRequired("ADMIN")
  async inviteMember(
    @Req() req: RequestWithUser,
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(InviteMemberSchema)) body: InviteMemberDto,
  ) {
    const workspaceId = req.workspace!.id;

    return this.workspaceService.inviteMember({
      workspaceId,
      inviterId: user.id,
      input: body,
    });
  }

  @Post("invitations/:token/accept")
  @UseGuards(ClerkAuthGuard)
  async acceptInvitation(@CurrentUser() user: AuthUser, @Param("token") token: string) {
    return this.workspaceService.acceptInvitation(user, token);
  }
}
