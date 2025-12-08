import { z } from "zod";
import { WorkspaceSummaryResponseSchema } from "./workspace.dto";

export const UserSummarySchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  defaultWorkspaceId: z.string().nullable(),
  lastProjectId: z.string().nullable(),
});

export type UserSummaryDto = z.infer<typeof UserSummarySchema>;

export const MeResponseSchema = z.object({
  user: UserSummarySchema,
  workspaces: z.array(WorkspaceSummaryResponseSchema),
  hasCompletedOnboarding: z.boolean(),
  activeWorkspaceId: z.string().nullable(),
  activeWorkspaceSlug: z.string().nullable(),
});

export type MeResponseDto = z.infer<typeof MeResponseSchema>;
