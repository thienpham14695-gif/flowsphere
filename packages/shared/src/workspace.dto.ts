import { z } from "zod";

export const WorkspaceRoleEnum = z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"]);

export type WorkspaceRole = z.infer<typeof WorkspaceRoleEnum>;

export const WORKSPACE_ROLE_ORDER: WorkspaceRole[] = ["VIEWER", "MEMBER", "ADMIN", "OWNER"];

export const WorkspaceSummaryResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  role: WorkspaceRoleEnum,
  isDefault: z.boolean().default(false),
});

export type WorkspaceSummaryResponseDto = z.infer<typeof WorkspaceSummaryResponseSchema>;

export const WorkspaceDetailResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  role: WorkspaceRoleEnum,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type WorkspaceDetailResponseDto = z.infer<typeof WorkspaceDetailResponseSchema>;

export const CreateWorkspaceSchema = z.object({
  name: z.string().min(1).max(100),
});

export type CreateWorkspaceDto = z.infer<typeof CreateWorkspaceSchema>;

export const UpdateWorkspaceSchema = z.object({
  name: z.string().min(1).max(100).optional(),
});

export type UpdateWorkspaceDto = z.infer<typeof UpdateWorkspaceSchema>;

export const InviteMemberSchema = z.object({
  email: z.string().email(),
  role: WorkspaceRoleEnum.default("MEMBER"),
});

export type InviteMemberDto = z.infer<typeof InviteMemberSchema>;
