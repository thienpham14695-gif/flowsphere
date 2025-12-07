import { PrismaService } from "@/infrastructure/prisma/prisma.service";
import { Reflector } from "@nestjs/core";
import { WORKSPACE_ROLE_ORDER, WorkspaceRole } from "@acme/shared";
import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { WORKSPACE_ID_PARAM, WORKSPACE_ROLE_KEY } from "@/core/constants/workspace.constants";
import { RequestWithUser } from "@/core/types/request-with-workspace";

@Injectable()
export class WorkspaceAccessGuard implements CanActivate {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestWithUser>();

    const userId = req.user?.id;
    if (!userId) {
      throw new ForbiddenException("Unauthenticated");
    }

    const workspaceId = this.getWorkspaceId(req);

    if (!workspaceId) {
      throw new BadRequestException("workspaceId is required in route params");
    }

    const requiredRole = this.reflector.get<WorkspaceRole | undefined>(
      WORKSPACE_ROLE_KEY,
      context.getHandler(),
    );

    // @@unique([workspaceId, userId], name: "workspaceId_userId")
    const membership = await this.prismaService.workspaceMember.findUnique({
      where: { userId_workspaceId: { userId, workspaceId } },
    });

    if (!membership) {
      throw new ForbiddenException("You are not a member of this workspace");
    }
    if (requiredRole && !this.hasSufficientRole(membership.role, requiredRole)) {
      throw new ForbiddenException("Insufficient workspace role");
    }

    // attach workspace context
    req.workspace = { id: workspaceId, role: membership.role };

    return true;
  }

  private getWorkspaceId(req: RequestWithUser): string | null {
    if (req.workspace?.id) {
      return req.workspace.id;
    }

    const params = req.params as Record<string, string | undefined>;
    const paramId = params[WORKSPACE_ID_PARAM];

    if (!paramId || typeof paramId !== "string") {
      return null;
    }

    return paramId;
  }

  private hasSufficientRole(userRole: WorkspaceRole, required: WorkspaceRole) {
    const order = WORKSPACE_ROLE_ORDER;
    return order.indexOf(userRole) >= order.indexOf(required);
  }
}
