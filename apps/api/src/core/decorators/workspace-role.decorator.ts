import { SetMetadata } from "@nestjs/common";
import { WORKSPACE_ROLE_KEY } from "@/core/constants/workspace.constants";
import { WorkspaceRole } from "@acme/shared";

export const WorkspaceRoleRequired = (role: WorkspaceRole) => SetMetadata(WORKSPACE_ROLE_KEY, role);
