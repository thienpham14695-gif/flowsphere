import { WorkspaceRole } from "@acme/shared";
import type { Request as ExpressRequest } from "express";
import type { AuthUser } from "@/core/types/request-with-auth";

export interface WorkspaceContext {
  id: string;
  role: WorkspaceRole;
}

export interface RequestWithUser extends ExpressRequest {
  user?: AuthUser;
  workspace?: WorkspaceContext;
}
