import { z } from "zod";
import { WorkspaceRoleSchema } from "./workspace.enum";

export const WorkspaceSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  role: WorkspaceRoleSchema,
  isDefault: z.boolean().default(false),
});

export const WorkspaceDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  role: WorkspaceRoleSchema,
  lastVisitedAt: z.string().nullable(),
});

export type WorkspaceDto = z.infer<typeof WorkspaceDtoSchema>;

export type WorkspaceSummaryDto = z.infer<typeof WorkspaceSummarySchema>;
