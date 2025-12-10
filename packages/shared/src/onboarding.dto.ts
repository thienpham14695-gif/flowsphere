import { z } from "zod";

export const CompleteOnboardingSchema = z.object({
  workspaceName: z.string().min(1),
  workspaceSlug: z.string().min(1).optional(),
  projectName: z.string().min(1),
  projectDescription: z.string().max(256),
});

export type CompleteOnboardingDto = z.infer<typeof CompleteOnboardingSchema>;
