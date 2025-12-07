import { z } from "zod";

export const WorkspaceRoleSchema = z.enum([
  "OWNER",
  "ADMIN",
  "MEMBER",
  "VIEWER",
]);

export type WorkspaceRole = z.infer<typeof WorkspaceRoleSchema>;

export const WORKSPACE_ROLE_ORDER: WorkspaceRole[] = [
  "VIEWER",
  "MEMBER",
  "ADMIN",
  "OWNER",
];
